import { desc, eq } from 'drizzle-orm';

import { db } from '@/db/drizzle';
import { blogs } from '@/db/schemas/blogs';
import { tags } from '@/db/schemas/tags';

export const blogRepository = {
  async findAll() {
    return db
      .select({
        id: blogs.id,
        title: blogs.title,
        description: blogs.description,
        tag: tags.name,
        date: blogs.updatedAt,
      })
      .from(blogs)
      .innerJoin(tags, eq(tags.id, blogs.tagId))
      .orderBy(desc(blogs.updatedAt));
  },

  async findById(id: number) {
    const [blog] = await db
      .select({
        id: blogs.id,
        title: blogs.title,
        tag: tags.name,
        date: blogs.updatedAt,
        content: blogs.content,
      })
      .from(blogs)
      .innerJoin(tags, eq(tags.id, blogs.tagId))
      .where(eq(blogs.id, id))
      .limit(1);

    return blog ?? null;
  },
};
