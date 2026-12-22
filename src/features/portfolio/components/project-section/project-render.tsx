'use client';

import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

import { ShowMore } from '@/components/ui/show-more';
import { getProjectsAction } from '@/features/portfolio/portfolio-actions';
import { ProjectItem } from '@/features/portfolio/portfolio-types';

import { ProjectCard } from './project-card';

interface ProjectRenderProps {
  initialData: ProjectItem[];
  limit: number;
}

export function ProjectRender({ limit, initialData }: ProjectRenderProps) {
  const { data } = useQuery({
    queryKey: ['projects'],
    queryFn: getProjectsAction,
    initialData,
    staleTime: 5 * 60 * 1000,
  });

  const [expanded, setExpanded] = useState(false);
  const countProject = Math.max(0, data.length - limit);
  const visibleProject = expanded ? data : data.slice(0, limit);
  return (
    <>
      <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {visibleProject.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
      <ShowMore
        expanded={expanded}
        hiddenCount={countProject}
        onToggle={() => setExpanded((prev) => !prev)}
      />
    </>
  );
}
