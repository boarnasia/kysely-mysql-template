import { db } from "../lib/kysely";
import { sql } from "kysely";

/**
 * ソフトデリートのデモを実行
 */
export default async function runSoftDeleteDemo() {
    console.log("\n-- SQL-like: INSERT sample user for soft-delete");
    const email = `soft+${Date.now()}@example.com`;
    await db
        .insertInto("User")
        .values({ email, name: "Soft" })
        .execute();
    
    // MySQL では RETURNING がサポートされていないため、挿入後にSELECTで取得
    const u = await db
        .selectFrom("User")
        .selectAll()
        .where("email", "=", email)
        .executeTakeFirstOrThrow();
    console.log("Created for soft-delete:");
    console.table([u]);

    console.log("\n-- SQL-like: SOFT DELETE: UPDATE User SET deletedAt = NOW() WHERE id = ?");
    await db
        .updateTable("User")
        .set({ deletedAt: sql`NOW()` })
        .where("id", "=", u.id)
        .execute();
    
    // MySQL では RETURNING がサポートされていないため、更新後にSELECTで取得
    const soft = await db
        .selectFrom("User")
        .selectAll()
        .where("id", "=", u.id)
        .executeTakeFirstOrThrow();
    console.log("Soft-deleted:");
    console.table([soft]);

    console.log("\n-- SQL-like: SELECT * FROM User WHERE deletedAt IS NULL (find active users)");
    const active = await db
        .selectFrom("User")
        .selectAll()
        .where("deletedAt", "is", null)
        .execute();
    console.log("Active users (deletedAt IS NULL):");
    console.table(active);
}
