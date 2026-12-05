
const mysql = require('mysql2/promise');
require('dotenv').config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,

    enableKeepAlive: true
});

// Test database connection
const testConnection = async () => {
    try {
        const connection = await db.getConnection();

        console.log('MySQL Database Connected Successfully!');
        console.log(`Database: ${process.env.DB_NAME}`);

        connection.release();
    } catch (error) {
        console.error('MySQL Connection Failed:', error.message);
    }
};

testConnection();

module.exports = db;
