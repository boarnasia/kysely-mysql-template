import { db } from "../lib/kysely";
import { faker } from "@faker-js/faker";

/**
 * 単一操作のサンプルを実行 (create/read/update/delete)
 */
export default async function runSingleOperations() {
    const email = faker.internet.exampleEmail().toLowerCase();
    const name = `${faker.person.firstName()} ${faker.person.lastName()}`;

    console.log("\n-- SQL-like: INSERT INTO User ...");
    await db
        .insertInto("User")
        .values({ email, name })
        .execute();
    
    // MySQL では RETURNING がサポートされていないため、挿入後にSELECTで取得
    const user = await db
        .selectFrom("User")
        .selectAll()
        .where("email", "=", email)
        .executeTakeFirstOrThrow();
    console.log("Created user:");
    console.table([user]);

    console.log("\n-- SQL-like: UPDATE User SET name = ? WHERE id = ?");
    await db
        .updateTable("User")
        .set({ name: `${name} Updated` })
        .where("id", "=", user.id)
        .execute();
    
    // MySQL では RETURNING がサポートされていないため、更新後にSELECTで取得
    const updated = await db
        .selectFrom("User")
        .selectAll()
        .where("id", "=", user.id)
        .executeTakeFirstOrThrow();
    console.log("Updated user:");
    console.table([updated]);

    console.log("\n-- SQL-like: UPSERT User ...");
    await db
        .insertInto("User")
        .values({ email: user.email, name: `${name} Updated` })
        .onDuplicateKeyUpdate({ name: `${name} Updated` })
        .execute();
    
    // MySQL では RETURNING がサポートされていないため、UPSERTの後にSELECTで取得
    const upserted = await db
        .selectFrom("User")
        .selectAll()
        .where("id", "=", user.id)
        .executeTakeFirstOrThrow();
    console.log("Upserted user:");
    console.table([upserted]);

    console.log("\n-- SQL-like: SELECT * FROM User WHERE id = ? (findUnique)");
    const found = await db
        .selectFrom("User")
        .selectAll()
        .where("id", "=", user.id)
        .executeTakeFirst();
    console.log("Find unique:");
    console.table(found ? [found] : []);

    console.log("\n-- SQL-like: DELETE FROM User WHERE id = ?");
    const deleted = await db
        .deleteFrom("User")
        .where("id", "=", user.id)
        .executeTakeFirst();
    console.log("Deleted user (hard):");
    console.table(deleted ? [deleted] : []);
}
