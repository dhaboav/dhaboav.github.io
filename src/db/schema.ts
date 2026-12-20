import * as t from 'drizzle-orm/pg-core';

// Helper func
const timestamps = {
  createdAt: t.timestamp({ withTimezone: true }).defaultNow().notNull(),
  updatedAt: t
    .timestamp({ withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
};

// Table
const tags = t.snakeCase.table('tags', {
  id: t.integer().primaryKey().generatedAlwaysAsIdentity(),
  name: t.text().notNull(),
});

const blogs = t.snakeCase.table('blogs', {
  id: t.integer().primaryKey().generatedAlwaysAsIdentity(),
  tagId: t
    .integer()
    .references(() => tags.id)
    .notNull(),

  title: t.varchar({ length: 256 }).notNull(),
  description: t.varchar({ length: 256 }).notNull(),
  content: t.text(),
  ...timestamps,
});

export { tags, blogs };
