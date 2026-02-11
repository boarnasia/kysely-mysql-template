import "dotenv/config";
import { Kysely, MysqlDialect } from "kysely";
import { createPool } from "mysql2";
import type { DB } from "./types";

const dialect = new MysqlDialect({
    pool: async () => createPool({
        host: process.env.DATABASE_HOST || '127.0.0.1',
        port: Number(process.env.DATABASE_PORT || 3306),
        user: process.env.DATABASE_USER || 'root',
        password: process.env.DATABASE_PASSWORD || '',
        database: process.env.DATABASE_NAME || 'prisma_test_db',
        connectionLimit: 1,
    }),
});

export const db = new Kysely<DB>({ dialect });
