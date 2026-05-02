const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import the table initializer
const { createUserTable } = require('./user'); 
const authRoutes = require('./routes/authRoutes');
const noteRoutes = require('./routes/noteRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);

const PORT = process.env.PORT || 5000;

// Initialize Database then Start Server
createUserTable().then(() => {
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
});