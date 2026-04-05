import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import db from "./src/lib/db";
import "./src/lib/seed"; // Run seed on start

const JWT_SECRET = process.env.JWT_SECRET || "smart-rfid-secret-key";

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  app.use(express.json());

  // --- Auth Middleware ---
  const verifyToken = (req: any, res: any, next: any) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token provided" });

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      next();
    } catch (err) {
      res.status(401).json({ message: "Invalid token" });
    }
  };

  const requireRole = (roles: string[]) => (req: any, res: any, next: any) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };

  // --- API Routes ---

  // Auth
  app.post("/api/auth/login", async (req, res) => {
    const { id, password, role } = req.body;
    const user: any = db.prepare("SELECT * FROM users WHERE id = ? AND role = ?").get(id, role);

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: "24h" });
    res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
  });

  app.get("/api/auth/me", verifyToken, (req: any, res) => {
    const user: any = db.prepare("SELECT id, name, role, email, photo_url FROM users WHERE id = ?").get(req.user.id);
    res.json(user);
  });

  // Tap Endpoint (Hardware Bridge)
  app.post("/api/tap", async (req, res) => {
    const { reader_id, uid, reader_type } = req.body;
    const user: any = db.prepare("SELECT * FROM users WHERE uid = ?").get(uid);

    if (!user) {
      io.emit("alert", { message: `Unauthorized tap with UID: ${uid}`, zone: reader_id, timestamp: new Date() });
      return res.status(404).json({ success: false, message: "User not found" });
    }

    let resultMessage = "";
    const now = new Date().toISOString();

    if (reader_type === "attendance") {
      const reader: any = db.prepare("SELECT * FROM readers WHERE reader_id = ?").get(reader_id);
      db.prepare("INSERT INTO attendance (person_id, role, subject_code, class, reader_id, timestamp, status) VALUES (?, ?, ?, ?, ?, ?, ?)")
        .run(user.id, user.role, "GEN101", reader?.assigned_class || "N/A", reader_id, now, "Present");
      resultMessage = "Attendance Marked";
    } else if (reader_type === "payment") {
      const amount = 85.00; // Fixed for demo
      const student: any = db.prepare("SELECT * FROM students WHERE user_id = ?").get(user.id);
      if (student && student.wallet_balance >= amount) {
        const newBalance = student.wallet_balance - amount;
        db.prepare("UPDATE students SET wallet_balance = ? WHERE user_id = ?").run(newBalance, user.id);
        db.prepare("INSERT INTO transactions (student_id, amount, type, description, timestamp) VALUES (?, ?, ?, ?, ?)")
          .run(user.id, amount, "debit", "Canteen Purchase", now);
        resultMessage = `₹${amount} Deducted. Balance: ₹${newBalance}`;
      } else {
        resultMessage = "Insufficient Balance";
      }
    } else if (reader_type === "door") {
      db.prepare("INSERT INTO access_logs (person_id, zone, entry_time, authorized) VALUES (?, ?, ?, ?)")
        .run(user.id, "Main Lab", now, 1);
      resultMessage = "Door Unlocked";
    } else if (reader_type === "library") {
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 14);
      db.prepare("INSERT INTO library_issues (person_id, book_id, book_title, issue_date, due_date) VALUES (?, ?, ?, ?, ?)")
        .run(user.id, "BK-" + Math.floor(Math.random() * 1000), "Random Book", now.split('T')[0], dueDate.toISOString().split('T')[0]);
      resultMessage = "Book Issued";
    } else if (reader_type === "activity") {
      db.prepare("INSERT INTO activity_sessions (person_id, zone, start_time) VALUES (?, ?, ?)")
        .run(user.id, "Gym", now);
      resultMessage = "Session Logged";
    }

    io.emit("tap_event", {
      student: { name: user.name, id: user.id, photo_url: user.photo_url },
      reader: { id: reader_id, type: reader_type },
      result: resultMessage,
      timestamp: now
    });

    res.json({ success: true, message: resultMessage });
  });

  // Student Routes
  app.get("/api/student/:id/profile", verifyToken, (req, res) => {
    const profile = db.prepare(`
      SELECT u.*, s.class, s.section, s.semester, s.batch, s.wallet_balance
      FROM users u JOIN students s ON u.id = s.user_id
      WHERE u.id = ?
    `).get(req.params.id);
    res.json(profile);
  });

  app.get("/api/student/:id/attendance", verifyToken, (req, res) => {
    const attendance = db.prepare("SELECT * FROM attendance WHERE person_id = ? ORDER BY timestamp DESC").all(req.params.id);
    res.json(attendance);
  });

  app.get("/api/student/:id/transactions", verifyToken, (req, res) => {
    const transactions = db.prepare("SELECT * FROM transactions WHERE student_id = ? ORDER BY timestamp DESC").all(req.params.id);
    res.json(transactions);
  });

  app.get("/api/student/:id/access-logs", verifyToken, (req, res) => {
    const logs = db.prepare("SELECT * FROM access_logs WHERE person_id = ? ORDER BY entry_time DESC").all(req.params.id);
    res.json(logs);
  });

  app.get("/api/student/:id/library", verifyToken, (req, res) => {
    const library = db.prepare("SELECT * FROM library_issues WHERE person_id = ? ORDER BY issue_date DESC").all(req.params.id);
    res.json(library);
  });

  app.get("/api/student/:id/activity", verifyToken, (req, res) => {
    const activity = db.prepare("SELECT * FROM activity_sessions WHERE person_id = ? ORDER BY start_time DESC").all(req.params.id);
    res.json(activity);
  });

  app.get("/api/notices", verifyToken, (req: any, res) => {
    const notices = db.prepare("SELECT * FROM notices WHERE target_role = ? OR target_role = 'all' ORDER BY posted_at DESC").all(req.user.role);
    res.json(notices);
  });

  app.post("/api/student/:id/leave", verifyToken, (req, res) => {
    const { from_date, to_date, reason, role } = req.body;
    db.prepare("INSERT INTO leave_requests (person_id, role, from_date, to_date, reason, status) VALUES (?, ?, ?, ?, ?, ?)")
      .run(req.params.id, role, from_date, to_date, reason, 'pending');
    res.json({ success: true });
  });

  // Admin/Superadmin Routes
  app.get("/api/admin/stats", verifyToken, requireRole(['admin', 'superadmin']), (req, res) => {
    const totalStudents = db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'student'").get() as any;
    const totalStaff = db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'staff'").get() as any;
    const totalWallet = db.prepare("SELECT SUM(wallet_balance) as sum FROM students").get() as any;
    res.json({
      totalStudents: totalStudents.count,
      totalStaff: totalStaff.count,
      totalWallet: totalWallet.sum || 0
    });
  });

  app.get("/api/admin/readers", verifyToken, requireRole(['admin', 'superadmin']), (req, res) => {
    const readers = db.prepare("SELECT * FROM readers").all();
    res.json(readers);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const PORT = 3000;
  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

  // Reader status ping simulation
  setInterval(() => {
    const readers = db.prepare("SELECT * FROM readers").all() as any[];
    io.emit("reader_status", readers.map(r => ({ ...r, status: Math.random() > 0.05 ? 'online' : 'offline' })));
  }, 30000);
}

startServer();
