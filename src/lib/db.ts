import { drizzle } from 'drizzle-orm/libsql';
import client from './turso';
import * as schema from './schema';

export const db = drizzle(client, { schema });
