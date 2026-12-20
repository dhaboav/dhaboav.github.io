import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import 'server-only';

const pool = new Pool({
  host: process.env.POSTGRES_HOST,
  port: Number(process.env.POSTGRES_PORT ?? 5432),
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DATABASE,
});

export const db = drizzle({ client: pool });
