const pool = require('../config/db');

const createUsersTable = async () => {
    const queryText = `
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            first_name VARCHAR(50) NOT NULL,
            last_name VARCHAR(50) NOT NULL,
            cell_no VARCHAR(15) UNIQUE NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `;
    try {
        // ఇక్కడ pool.query ఇప్పుడు పక్కాగా పని చేస్తుంది friend
        await pool.query(queryText);
        console.log("📊 'users' table is ready with new V2 fields in PostgreSQL, Partner!");
    } catch (err) {
        console.error("❌ Error creating 'users' table:", err.message);
    }
};

module.exports = { createUsersTable };