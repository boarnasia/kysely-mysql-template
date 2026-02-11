import { Kysely, sql } from 'kysely'

export async function up(db: Kysely<any>): Promise<void> {
  // Create Category table
  await db.schema
    .createTable('Category')
    .addColumn('id', 'integer', (col) => col.primaryKey().autoIncrement())
    .addColumn('name', 'varchar(255)', (col) => col.notNull())
    .execute()

  // Create User table
  await db.schema
    .createTable('User')
    .addColumn('id', 'integer', (col) => col.primaryKey().autoIncrement())
    .addColumn('name', 'varchar(255)')
    .addColumn('email', 'varchar(255)', (col) => col.notNull())
    .addColumn('status', sql`enum("ACTIVE", "INACTIVE")`, (col) =>
      col.notNull().defaultTo('ACTIVE')
    )
    .addColumn('createdAt', 'timestamp', (col) =>
      col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
    )
    .addColumn('updatedAt', 'timestamp', (col) =>
      col.notNull().defaultTo(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`)
    )
    .addColumn('deletedAt', 'timestamp')
    .execute()

  // Create Post table
  await db.schema
    .createTable('Post')
    .addColumn('id', 'integer', (col) => col.primaryKey().autoIncrement())
    .addColumn('title', 'varchar(255)', (col) => col.notNull())
    .addColumn('content', 'text')
    .addColumn('published', 'boolean', (col) =>
      col.notNull().defaultTo(false)
    )
    .addColumn('authorId', 'integer', (col) =>
      col.notNull().references('User.id').onDelete('cascade')
    )
    .addColumn('categoryId', 'integer', (col) =>
      col.references('Category.id').onDelete('set null')
    )
    .execute()
}

export async function down(db: Kysely<any>): Promise<void> {
  // Drop tables in reverse order of creation
  await db.schema.dropTable('Post').execute()
  await db.schema.dropTable('User').execute()
  await db.schema.dropTable('Category').execute()
}
