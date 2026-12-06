import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';

const cwd = process.cwd();
const projectRoot = path.basename(cwd) === 'server' ? path.resolve(cwd, '..') : cwd;

for (const envPath of [path.join(projectRoot, '.env'), path.join(cwd, '.env')]) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath, override: false });
  }
}

const resolveFromRoot = (value: string) => {
  if (path.isAbsolute(value)) return value;
  return path.resolve(projectRoot, value);
};

function requiredSecret(name: 'JWT_SECRET' | 'ADMIN_PASSWORD' | 'FAMILY_PASSWORD'): string {
  const value = process.env[name];
  if (!value || !value.trim()) {
    throw new Error(name + ' must be set in the environment or .env');
  }
  return value;
}

export const config = {
  projectRoot,
  port: Number(process.env.PORT ?? 3001),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  jwtSecret: requiredSecret('JWT_SECRET'),
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
  databasePath: resolveFromRoot(process.env.DATABASE_PATH ?? './data/shopping-list.db'),
  defaultMonthlyBudget: Number(process.env.DEFAULT_MONTHLY_BUDGET ?? 3000),
  adminUsername: process.env.ADMIN_USERNAME ?? 'admin',
  adminPassword: requiredSecret('ADMIN_PASSWORD'),
  familyUsername: process.env.FAMILY_USERNAME ?? 'family',
  familyPassword: requiredSecret('FAMILY_PASSWORD'),
  staticRoot: path.join(projectRoot, 'web', 'dist')
};

