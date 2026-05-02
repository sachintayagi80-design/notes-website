const db = require('./config/db'); // Path adjusted to your new structure

const createUserTable = async () => {
    const query = `
        CREATE TABLE IF NOT EXISTS Users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(255) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            role ENUM('user', 'admin') DEFAULT 'user'
        );
    `;
    try {
        await db.execute(query);
        console.log("✅ User table verified/created in Database.");
    } catch (err) {
        console.error("❌ Error creating User table:", err);
    }
};

module.exports = { createUserTable };