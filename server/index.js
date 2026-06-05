import db  from './config/db.js';
import express from 'express';
import authRoutes from './routes/auth.Routes.js';
import { errorHandler } from './middleware/errorHandler.Middleware.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

connectDB();