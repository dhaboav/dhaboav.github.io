'use client';

import { useState } from 'react';
import { ShowMore } from '@/components/ui/show-more';
import { SectionHeader } from '../section-header';
import { ProjectCard } from './project-card';

const PROJECT_LIMIT = 3;
const projectData = [
  {
    id: 1,
    techStack: ['Typescript', 'NextJS', 'React'],
    repoLink: 'https://github.com/dhaboav/ReadQuest',
    demoLink: 'https://read-quest-six.vercel.app',
    title: 'Bookshelf & Reading Tracker App',
    description: 'Personal web bookshelf for organizing books and tracking reading progress.',
  },
  {
    id: 2,
    techStack: ['Python', 'OpenCV', 'FastAPI'],
    repoLink: 'https://github.com/dhaboav/trueformat-backend',
    title: 'Automated ID Photo Validator',
    description:
      'A FastAPI-based backend service that validates ID photos using computer vision. It checks single-person presence, blue or red background colors, and clothing similarity against organization-provided reference images, returning similarity scores and pass/fail results.',
  },
  {
    id: 3,
    techStack: ['Python', 'CTK', 'Socket Programming'],
    repoLink: 'https://github.com/dhaboav/robot-basestation',
    title: 'Multi-Robot Control Basestation',
    description:
      'A desktop application for controlling two KRSBI-B soccer robots simultaneously over Wi-Fi.',
  },
];

export function ProjectSection() {
  const [expanded, setExpanded] = useState(false);
  const countProject = Math.max(0, projectData.length - PROJECT_LIMIT);
  const visibleProject = expanded ? projectData : projectData.slice(0, PROJECT_LIMIT);

  return (
    <section id="projects" className="section-container">
      <div className="content-container layout">
        <SectionHeader index="03" title="Projects" note="things shipped in the open" />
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
      </div>
    </section>
  );
}
