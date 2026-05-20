import dotenv from 'dotenv';

dotenv.config();

type NodeEnv = 'development' | 'production' | 'test';

function readEnv(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function readNumberEnv(name: string, fallback: string): number {
  const value = Number(readEnv(name, fallback));

  if (Number.isNaN(value)) {
    throw new Error(`${name} must be a valid number`);
  }

  return value;
}

function readNodeEnv(): NodeEnv {
  const nodeEnv = readEnv('NODE_ENV', 'development');

  if (!['development', 'production', 'test'].includes(nodeEnv)) {
    throw new Error('NODE_ENV must be one of: development, production, test');
  }

  return nodeEnv as NodeEnv;
}

export const env = {
  nodeEnv: readNodeEnv(),
  port: readNumberEnv('PORT', '4000'),
  clientUrl: readEnv('CLIENT_URL', 'http://localhost:5173'),
  mongoDbUri: process.env.MONGODB_URI,
} as const;
