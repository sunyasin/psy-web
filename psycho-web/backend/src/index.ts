import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { createServer } from 'http';
import { Server as SocketServer } from 'socket.io';
import { config } from './config';
import authRoutes from './routes/auth.routes';
import goalsRoutes from './routes/goals.routes';
import sessionsRoutes from './routes/sessions.routes';
import messagesRoutes from './routes/messages.routes';
import testsRoutes from './routes/tests.routes';
import moodRoutes from './routes/mood.routes';
import analyticsRoutes from './routes/analytics.routes';
import { errorMiddleware, notFoundMiddleware } from './middleware/error.middleware';

const app = express();
const httpServer = createServer(app);

// Socket.io setup
const io = new SocketServer(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/goals', goalsRoutes);
app.use('/api/sessions', sessionsRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/tests', testsRoutes);
app.use('/api/mood', moodRoutes);
app.use('/api/analytics', analyticsRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use(notFoundMiddleware);
app.use(errorMiddleware);

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('send_message', async (data) => {
    // Handle real-time messaging
    socket.emit('message_received', { ...data, timestamp: new Date().toISOString() });
  });

  socket.on('typing', (data) => {
    socket.broadcast.emit('user_typing', data);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Start server
const PORT = config.port;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export { app, httpServer, io };
