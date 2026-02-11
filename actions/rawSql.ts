import { db } from "../lib/kysely";
import { sql } from "kysely";
import { faker } from "@faker-js/faker";
import type { User } from "../lib/types";
import { UserStatus } from "../lib/types";
import type { Insertable } from "kysely";

type SeedUser = Insertable<User>;

export default async function runRawSql() {
    console.log("Seeding users (clearing existing users first)...");

    await db.deleteFrom("User").execute();
    console.log("Cleared existing users.");

    const seedUsers = Array.from({ length: 100 }, (): SeedUser => ({
        email: faker.internet.exampleEmail().toLowerCase(),
        name: `${faker.person.firstName()} ${faker.person.lastName()}`,
        status: faker.helpers.arrayElement(Object.values(UserStatus)) as UserStatus,
    }));

    await db
        .insertInto("User")
        .values(seedUsers)
        .ignore()
        .execute();
    console.log(`Inserted ${seedUsers.length} users (including deterministic Alice).`);

    // サンプルに使う値を取得
    const sampleEmail = seedUsers[0]?.email;

    // Select 文のサンプル1
    console.log("\n-- Raw SQL: SELECT * FROM `User` LIMIT 5");
    const all = await sql<User>`SELECT * FROM \`User\` LIMIT 5`.execute(db);
    console.log(`rows: ${all.rows.length}`);
    console.table(all.rows);

    // Select 文のサンプル2
    console.log("\n-- Raw SQL: add WHERE email = ? (LIMIT 5)");
    if (sampleEmail) {
        const byEmail = await sql<User>`SELECT * FROM \`User\` WHERE email = ${sampleEmail} LIMIT 5`.execute(db);
        console.log(`rows: ${byEmail.rows.length}`);
        console.table(byEmail.rows);
    } else {
        console.log("No sampleEmail available, skipping by-email query.");
    }

    //UPDATE の例
    console.log("\n-- Raw SQL: UPDATE `User` SET name = 'Updated Name', updatedAt = NOW() WHERE email = ?");
    const sampleName = "Updated Name";
    const updateResult = await sql`UPDATE \`User\` SET name = ${sampleName}, updatedAt = NOW() WHERE email = ${sampleEmail}`.execute(db);
    console.log("updated rows:", updateResult.numAffectedRows);

    const updatedUser = await db
        .selectFrom("User")
        .selectAll()
        .where("email", "=", sampleEmail!)
        .executeTakeFirst();
    console.log("updated user:", updatedUser);
}
