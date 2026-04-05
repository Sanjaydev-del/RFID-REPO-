import db from './db';
import bcrypt from 'bcryptjs';

async function seed() {
  const passwordHash = await bcrypt.hash('password123', 10);
  const adminHash = await bcrypt.hash('admin123', 10);
  const superAdminHash = await bcrypt.hash('superadmin123', 10);

  // Seed Users
  const insertUser = db.prepare(`
    INSERT OR IGNORE INTO users (id, name, uid, role, email, phone, photo_url, password_hash, department)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertUser.run('KCE-2024-0847', 'Arun Kumar', 'A3F2-88C1', 'student', 'arun@example.com', '9876543210', 'https://i.pravatar.cc/150?u=arun', passwordHash, 'ECE');
  insertUser.run('STF-2021-0012', 'Dr. Meena Raj', 'B4G3-99D2', 'staff', 'meena@example.com', '9876543211', 'https://i.pravatar.cc/150?u=meena', passwordHash, 'ECE');
  insertUser.run('Admin01', 'System Admin', 'C5H4-00E3', 'admin', 'admin@example.com', '9876543212', 'https://i.pravatar.cc/150?u=admin', adminHash, 'Administration');
  insertUser.run('SADM-001', 'Super Admin', 'D6I5-11F4', 'superadmin', 'superadmin@example.com', '9876543213', 'https://i.pravatar.cc/150?u=superadmin', superAdminHash, 'Management');

  // Seed Student
  db.prepare(`
    INSERT OR IGNORE INTO students (student_id, user_id, class, section, semester, batch, parent_phone, wallet_balance)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run('KCE-2024-0847', 'KCE-2024-0847', 'ECE-A', 'A', 4, '2024', '9876543219', 1165.00);

  // Seed Staff
  db.prepare(`
    INSERT OR IGNORE INTO staff (staff_id, user_id, designation, department, subjects_assigned, classes_assigned, salary, joining_date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run('STF-2021-0012', 'STF-2021-0012', 'HOD ECE', 'ECE', 'ECE301, ECE302', 'ECE-A, ECE-B', 75000.00, '2021-06-15');

  // Seed Readers
  const insertReader = db.prepare(`
    INSERT OR IGNORE INTO readers (reader_id, reader_type, location, ip_address, assigned_class, status)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  insertReader.run('R001', 'attendance', 'Classroom 301', '192.168.1.10', 'ECE-A', 'online');
  insertReader.run('R002', 'payment', 'Canteen Counter 1', '192.168.1.11', null, 'online');
  insertReader.run('R003', 'door', 'PCB Lab Entrance', '192.168.1.12', null, 'online');
  insertReader.run('R004', 'library', 'Library Main Desk', '192.168.1.13', null, 'online');
  insertReader.run('R005', 'activity', 'Gym Entrance', '192.168.1.14', null, 'online');

  // Seed some history for Arun Kumar
  const now = new Date();
  const today = now.toISOString().split('T')[0];

  // Attendance
  db.prepare(`INSERT INTO attendance (person_id, role, subject_code, class, reader_id, timestamp, status) VALUES (?, ?, ?, ?, ?, ?, ?)`).run(
    'KCE-2024-0847', 'student', 'ECE301', 'ECE-A', 'R001', `${today} 08:55:00`, 'Present'
  );

  // Transaction
  db.prepare(`INSERT INTO transactions (student_id, amount, type, description, timestamp) VALUES (?, ?, ?, ?, ?)`).run(
    'KCE-2024-0847', 85.00, 'debit', 'Canteen - Lunch', `${today} 12:30:00`
  );

  // Access Log
  db.prepare(`INSERT INTO access_logs (person_id, zone, entry_time, exit_time, authorized) VALUES (?, ?, ?, ?, ?)`).run(
    'KCE-2024-0847', 'PCB Lab', `${today} 14:00:00`, `${today} 14:05:00`, 1
  );

  // Library
  db.prepare(`INSERT INTO library_issues (person_id, book_id, book_title, issue_date, due_date) VALUES (?, ?, ?, ?, ?)`).run(
    'KCE-2024-0847', 'BK-992', 'Advanced Microprocessors', `${today} 16:15:00`, '2026-04-19'
  );

  // Activity
  db.prepare(`INSERT INTO activity_sessions (person_id, zone, start_time, end_time, duration_minutes) VALUES (?, ?, ?, ?, ?)`).run(
    'KCE-2024-0847', 'Gym', `${today} 17:31:00`, `${today} 18:48:00`, 77
  );

  console.log('Database seeded successfully');
}

seed().catch(console.error);
