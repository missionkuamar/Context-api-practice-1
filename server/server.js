import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import path from 'path';
// Load env vars
dotenv.config({ path: './server/.env' });

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookie parser
app.use(cookieParser());

// Enable CORS
app.use(cors({
  origin: 'https://task-create-web-st6u-iota.vercel.app || http://localhost:3000',
  credentials: true,
  methods: 'GET, POST, PUT, DELETE',
}));

const _dirname = path.resolve();
// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

const PORT = process.env.PORT || 5000;
app.use(express.static(path.join(_dirname, 'frontend', 'dist')));

app.use((req, res, next) => {
  res.sendFile(path.join(_dirname, 'frontend', 'dist', 'index.html'));
});
const server  
= app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  server.close(() => process.exit(1));
});