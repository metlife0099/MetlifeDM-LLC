import { createServer } from 'node:http';
import { Server as SocketServer } from 'socket.io';
import createApp from './app.js';
import config from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';

const app = createApp();
const httpServer = createServer(app);
const io = new SocketServer(httpServer, {
  cors: { origin: config.cors.allowedOrigins, credentials: true },
  transports: ['websocket', 'polling'],
});

io.on('connection', (socket) => {
  // Authentication and authorized rooms are introduced in Phase 2.
  socket.emit('system:ready', { service: 'metlifedm-crm', timestamp: new Date().toISOString() });
});

let shuttingDown = false;
const shutdown = async (signal) => {
  if (shuttingDown) return;
  shuttingDown = true;
  console.info(`[CRM API] ${signal} received; shutting down`);
  io.close();
  httpServer.close(async () => {
    await disconnectDatabase();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10000).unref();
};

const start = async () => {
  await connectDatabase();
  httpServer.listen(config.server.port, () => {
    console.info(`[CRM API] listening on http://localhost:${config.server.port}${config.server.apiPrefix}`);
  });
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('unhandledRejection', (error) => {
  console.error('[CRM API] unhandled rejection', error);
  shutdown('unhandledRejection');
});
process.on('uncaughtException', (error) => {
  console.error('[CRM API] uncaught exception', error);
  shutdown('uncaughtException');
});

start().catch((error) => {
  console.error('[CRM API] startup failed', error.message);
  process.exit(1);
});
