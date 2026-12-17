import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';

const app = express();

app.use(cors({ origin: env.frontendOrigin }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'helpdesk-api',
    timestamp: new Date().toISOString(),
  });
});

export default app;
