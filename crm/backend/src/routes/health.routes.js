import { Router } from 'express';
import { databaseHealth } from '../config/database.js';

const router = Router();

router.get('/', (_req, res) => {
  const database = databaseHealth();
  const healthy = database.status === 'connected';
  res.status(healthy ? 200 : 503).json({
    success: healthy,
    data: {
      service: 'metlifedm-crm-api',
      status: healthy ? 'healthy' : 'degraded',
      database,
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    },
  });
});

export default router;
