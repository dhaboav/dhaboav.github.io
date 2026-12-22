import { desc, eq, getTableColumns, sql } from 'drizzle-orm';

import { db } from '@/db/drizzle';
import { categories } from '@/db/schemas/categories';
import { projects } from '@/db/schemas/projects';
import { projectsToSkills } from '@/db/schemas/projects-to-skills';
import { skills } from '@/db/schemas/skills';

const projectRepository = {
  async findAll() {
    return db
      .select({
        ...getTableColumns(projects),
        techStack: sql<string[]>`
          coalesce(
            array_agg(${skills.name})
              filter (where ${skills.id} is not null),
            '{}'
          )
        `,
      })
      .from(projects)
      .leftJoin(projectsToSkills, eq(projects.id, projectsToSkills.projectId))
      .leftJoin(skills, eq(projectsToSkills.skillId, skills.id))
      .groupBy(projects.id)
      .orderBy(desc(projects.createdAt))
      .limit(9);
  },
};

const skillRepository = {
  async findAll() {
    return db
      .select({
        category: categories.name,
        stack: sql<string[]>`array_agg(${skills.name})`,
      })
      .from(skills)
      .innerJoin(categories, eq(categories.id, skills.categoryId))
      .groupBy(categories.id);
  },
};

export { projectRepository, skillRepository };
