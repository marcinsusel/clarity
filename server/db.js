const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.resolve(__dirname, 'finance.db');
const db = new Database(dbPath);

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    description TEXT,
    amount REAL,
    currency TEXT,
    category TEXT
  )
`);

console.log('Database initialized at', dbPath);

module.exports = db;
