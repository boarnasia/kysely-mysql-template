import { db } from "../lib/kysely";
import { UserStatus } from "../lib/types";

export default async function runBulkOperations() {
    console.log("\n-- SQL-like: INSERT INTO User (many) ...");
    const result = await db
        .insertInto("User")
        .values([
            { email: `bob+${Date.now()}@example.com`, name: "Bob" },
            { email: `carol+${Date.now()}@example.com`, name: "Carol" }
        ])
        .ignore() // skipDuplicates に相当
        .execute();
    console.log(`Inserted ${result[0]?.numInsertedOrUpdatedRows ?? 0} rows`);

    console.log("\n-- SQL-like: SELECT * FROM User (findMany)");
    const many = await db
        .selectFrom("User")
        .selectAll()
        .orderBy("createdAt", "desc")
        .limit(10)
        .execute();
    console.log("Users:");
    console.table(many);

    console.log("\n-- SQL-like: UPDATE User SET status='INACTIVE' WHERE name = 'Bob' (updateMany)");
    const upm = await db
        .updateTable("User")
        .set({ status: UserStatus.INACTIVE })
        .where("name", "=", "Bob")
        .executeTakeFirst();
    console.log("UpdateMany result:");
    console.table([{ numUpdatedRows: upm.numUpdatedRows }]);

    console.log("\n-- SQL-like: DELETE FROM User WHERE status='INACTIVE' (deleteMany)");
    const dm = await db
        .deleteFrom("User")
        .where("status", "=", UserStatus.INACTIVE)
        .executeTakeFirst();
    console.log("DeleteMany result:");
    console.table([{ numDeletedRows: dm.numDeletedRows }]);
}
