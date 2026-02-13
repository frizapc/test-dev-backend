import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import router from './src/routes/index.js';
import errorHandler from './src/middlewares/error.middleware.js';

// Load environtment from .env
dotenv.config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get('/', (req, res) => {
  res.json({ message: 'REST API Hewan Esa berjalan 🚀' });
});

// Routers
app.use('/api/v1', router);

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
