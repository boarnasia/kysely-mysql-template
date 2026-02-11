import { db } from "../lib/kysely";
import { sql } from "kysely";

async function printMessage(model: string, count: number): Promise<void> {
    console.log(`Deleting ${count} ${model}.`);
}

/**
 * Truncate all tables in the database.
 */
export default async function truncateAll() {
    const postCount = await db.selectFrom("Post").select(({ fn }) => [fn.count<number>("id").as("count")]).executeTakeFirst();
    const categoryCount = await db.selectFrom("Category").select(({ fn }) => [fn.count<number>("id").as("count")]).executeTakeFirst();
    const userCount = await db.selectFrom("User").select(({ fn }) => [fn.count<number>("id").as("count")]).executeTakeFirst();

    printMessage("posts", postCount?.count ?? 0);
    printMessage("categories", categoryCount?.count ?? 0);
    printMessage("users", userCount?.count ?? 0);

    await db.transaction().execute(async (trx) => {
        await sql`SET FOREIGN_KEY_CHECKS = 0;`.execute(trx);
        await sql`TRUNCATE TABLE \`User\`;`.execute(trx);
        await sql`TRUNCATE TABLE \`Post\`;`.execute(trx);
        await sql`TRUNCATE TABLE \`Category\`;`.execute(trx);
        await sql`SET FOREIGN_KEY_CHECKS = 1;`.execute(trx);
    });

    console.log("All tables truncated.");
}
