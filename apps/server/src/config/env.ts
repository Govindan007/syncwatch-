import dotenv from 'dotenv';

dotenv.config();

function readEnv(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const env = {
  nodeEnv: readEnv('NODE_ENV', 'development'),
  port: Number(readEnv('PORT', '4000')),
  clientOrigin: readEnv('CLIENT_ORIGIN', 'http://localhost:5173'),
  mongoDbUri: readEnv('MONGODB_URI', 'mongodb://localhost:27017/syncstream'),
} as const;

if (Number.isNaN(env.port)) {
  throw new Error('PORT must be a valid number');
}
