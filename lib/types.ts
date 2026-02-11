import type { ColumnType } from "kysely";

export type Generated<T> = T extends ColumnType<infer S, infer I, infer U>
  ? ColumnType<S, I | undefined, U>
  : ColumnType<T, T | undefined, T>;

export type Timestamp = ColumnType<Date, Date | string, Date | string>;

export enum UserStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

export interface Category {
  id: Generated<number>;
  name: string;
}

export interface Post {
  authorId: number;
  categoryId: number | null;
  content: string | null;
  id: Generated<number>;
  published: Generated<boolean>;
  title: string;
}

export interface User {
  createdAt: Generated<Timestamp>;
  deletedAt: Timestamp | null;
  email: string;
  id: Generated<number>;
  name: string | null;
  status: Generated<UserStatus>;
  updatedAt: Generated<Timestamp>;
}

export interface DB {
  Category: Category;
  Post: Post;
  User: User;
}
