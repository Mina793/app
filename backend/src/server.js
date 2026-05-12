require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const app = express();
// Connect to MongoDB
connectDB();
// Middleware
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes); // Authentication routes
app.use('/api/tasks', require('./routes/taskRoutes'));
// Route
app.get('/', (req, res) => {
res.send('Welcome to the API!');
});
// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));