import { db } from "../lib/kysely";
import { expressionBuilder } from "kysely";

export default async function runAdvancedQueries() {
    console.log(
      "\n-- SQL-like: SELECT * FROM User WHERE name LIKE '%Alice%' OR email LIKE '%example.com%'"
    );
    const orRes = await db
      .selectFrom("User")
      .selectAll()
      .where((eb) =>
        eb.or([
          eb("name", "like", "%Alice%"),
          eb("email", "like", "%example.com%")
        ])
      )
      .execute();
    console.log("OR search results:");
    console.table(orRes);

    console.log("\n-- SQL-like: Relation filter: Find users who have SOME published posts");
    const usersWithPublished = await db
      .selectFrom("User")
      .selectAll("User")
      .where((eb) =>
        eb.exists(
          eb
            .selectFrom("Post")
            .select("Post.id")
            .whereRef("Post.authorId", "=", "User.id")
            .where("Post.published", "=", true)
        )
      )
      .execute();

    // postsの数をカウントするための追加クエリ
    const usersWithPostCounts = await Promise.all(
      usersWithPublished.map(async (user) => {
        const posts = await db
          .selectFrom("Post")
          .select(({ fn }) => [fn.count<number>("id").as("count")])
          .where("authorId", "=", user.id)
          .executeTakeFirst();
        return {
          id: user.id,
          email: user.email,
          posts: posts?.count ?? 0
        };
      })
    );

    console.log("Users with at least one published post:");
    console.table(usersWithPostCounts);
}
