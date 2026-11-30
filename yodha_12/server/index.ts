import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request Logger
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Mount Central API Routes
app.use('/api', apiRoutes);

// Health check endpoint
app.get('/health', (_req, res) => {
  res.json({
    status: 'ONLINE',
    system: 'YODHA HEALTH CARE ENTERPRISE API',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Root route
app.get('/', (_req, res) => {
  res.json({
    message: 'Welcome to YODHA HEALTH CARE Enterprise Backend API',
    endpoints: {
      health: '/health',
      apiDocs: '/api/docs',
      doctors: '/api/doctors',
      appointments: '/api/appointments',
      specialities: '/api/specialities',
      records: '/api/records',
      analytics: '/api/analytics/stats'
    }
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🏥 YODHA HEALTH CARE — ENTERPRISE BACKEND SERVER`);
  console.log(`🚀 API active and listening on port: ${PORT}`);
  console.log(`🌐 Base URL: http://localhost:${PORT}/api`);
  console.log(`⚡ Health Check: http://localhost:${PORT}/health`);
  console.log(`=======================================================`);
});

export default app;
