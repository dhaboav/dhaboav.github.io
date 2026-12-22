import { Suspense } from 'react';

import { SectionHeader } from '@/features/portfolio/components/section-header';
import { getProjectsAction } from '@/features/portfolio/portfolio-actions';

import { ProjectRender } from './project-render';

export function ProjectSection() {
  return (
    <section id="projects" className="section-container">
      <div className="content-container layout">
        <SectionHeader index="03" title="Projects" note="things shipped in the open" />
        <Suspense fallback={'loading...'}>
          <ProjectCardSection />
        </Suspense>
      </div>
    </section>
  );
}

async function ProjectCardSection() {
  const projects = await getProjectsAction();
  console.log(projects);
  return <ProjectRender initialData={projects} limit={3} />;
}
