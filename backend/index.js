const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { PrismaClient } = require('@prisma/client');

dotenv.config();
const app = express();
const prisma = new PrismaClient();

app.use(express.json());
app.use(cors());

app.get('/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json({
      message: '🎉 Database connected! PostgreSQL working!',
      users: users
    });
  } catch (error) {
    res.status(500).json({
      error: 'Database connection failed',
      details: error.message
    });
  }
});

app.get('/', (req, res) => {
  res.json({ 
    message: '🔥 Natna-el: PostgreSQL Backend LIVE! 🚀',
    status: 'success',
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});