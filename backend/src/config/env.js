import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const backendRoot = path.resolve(__dirname, '..', '..');

// Centralised environment loading for the backend:
//   1. base .env (server, ports, database, CORS)
//   2. per-service credential files (Postman key, ...)
// dotenv never overrides variables already set in the process
// environment, so real environment variables always win.
dotenv.config({ path: path.join(backendRoot, '.env') });
dotenv.config({ path: path.join(backendRoot, 'environments/postman.env') });

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT) || 4000,
  frontendOrigin: process.env.FRONTEND_ORIGIN ?? 'http://localhost:5173',
  mongodbUri: process.env.MONGODB_URI ?? 'mongodb://localhost:27017/helpdesk',
  postmanApiKey: process.env.POSTMAN_API_KEY ?? '',
};