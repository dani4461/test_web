const mysql = require('mysql2/promise');
require('dotenv').config();

// Connection pool - reuses connections instead of opening a new one per query
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'hotel_management',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Quick test used at server startup so failures are obvious immediately
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ MySQL connected successfully:', process.env.DB_NAME);
    connection.release();
  } catch (err) {
    console.error('❌ MySQL connection failed:', err.message);
    console.error('   Check your .env file (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME)');
  }
}

module.exports = { pool, testConnection };
