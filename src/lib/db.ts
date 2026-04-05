import Database from 'better-sqlite3';
import path from 'path';

const db = new Database('campus.db');

// Initialize schema
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT,
    uid TEXT UNIQUE,
    role TEXT CHECK(role IN ('student','staff','admin','superadmin')),
    email TEXT,
    phone TEXT,
    photo_url TEXT,
    password_hash TEXT,
    department TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE
  );

  CREATE TABLE IF NOT EXISTS students (
    student_id TEXT PRIMARY KEY,
    user_id TEXT,
    class TEXT,
    section TEXT,
    semester INTEGER,
    batch TEXT,
    parent_phone TEXT,
    wallet_balance DECIMAL(10,2),
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS staff (
    staff_id TEXT PRIMARY KEY,
    user_id TEXT,
    designation TEXT,
    department TEXT,
    subjects_assigned TEXT,
    classes_assigned TEXT,
    salary DECIMAL(10,2),
    joining_date DATE,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    person_id TEXT,
    role TEXT,
    subject_code TEXT,
    class TEXT,
    reader_id TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    status TEXT
  );

  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id TEXT,
    amount DECIMAL(10,2),
    type TEXT CHECK(type IN ('debit','credit')),
    description TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS access_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    person_id TEXT,
    zone TEXT,
    entry_time DATETIME,
    exit_time DATETIME,
    authorized BOOLEAN
  );

  CREATE TABLE IF NOT EXISTS library_issues (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    person_id TEXT,
    book_id TEXT,
    book_title TEXT,
    issue_date DATE,
    due_date DATE,
    returned BOOLEAN DEFAULT FALSE,
    fine_amount DECIMAL(10,2) DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS activity_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    person_id TEXT,
    zone TEXT,
    start_time DATETIME,
    end_time DATETIME,
    duration_minutes INTEGER
  );

  CREATE TABLE IF NOT EXISTS readers (
    reader_id TEXT PRIMARY KEY,
    reader_type TEXT,
    location TEXT,
    ip_address TEXT,
    assigned_class TEXT,
    last_ping DATETIME,
    status TEXT
  );

  CREATE TABLE IF NOT EXISTS notices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    posted_by TEXT,
    title TEXT,
    content TEXT,
    target_role TEXT,
    posted_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS leave_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    person_id TEXT,
    role TEXT,
    from_date DATE,
    to_date DATE,
    reason TEXT,
    status TEXT CHECK(status IN ('pending','approved','rejected')),
    reviewed_by TEXT,
    applied_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS audit_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    performed_by TEXT,
    action TEXT,
    target_id TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS system_settings (
    setting_key TEXT PRIMARY KEY,
    setting_value TEXT,
    updated_by TEXT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

export default db;
