import { cn } from 'cn';
import { ExternalLinkIcon } from 'lucide-react';
import { useState } from 'react';

import type { ProjectItem } from '@/shared/data/types';
import { useI18n } from '@/shared/i18n/useI18n';
import { Badge } from '@/shared/ui/badge';
import { buttonVariants } from '@/shared/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/ui/card';
import { ShowMore } from '@/shared/ui/show-more';
import { Github } from '@/shared/ui/sns-icon';

import { SectionHeading } from './section-heading';

const PROJECT_LIMIT = 3;

export function ProjectSection() {
  const { ui, data } = useI18n();
  const { sectionTitle, subtitle } = ui.project;
  const [expanded, setExpanded] = useState(false);
  const countProject = Math.max(0, data.project.length - PROJECT_LIMIT);
  const visibleProject = expanded ? data.project : data.project.slice(0, PROJECT_LIMIT);

  return (
    <section id="projects" className="section-container">
      <div className="content-container layout">
        <SectionHeading index="03" title={sectionTitle} note={subtitle} />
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

// Helper
function ProjectCard({ ...props }: ProjectItem) {
  return (
    <Card className="lift flex flex-col">
      <CardHeader className="flex-1">
        <CardTitle className="font-mono text-base font-bold">
          <span className="text-primary">./</span>
          {props.title}
        </CardTitle>
        <CardDescription className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
          {props.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-row flex-wrap items-center gap-2">
          {props.techStack.map((item, index) => (
            <Badge key={index} className="bg-border text-foreground font-mono text-xs">
              {item}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter
        className={cn(
          'grid gap-2 border-0 bg-transparent',
          props.demoLink ? 'grid-cols-2' : 'grid-cols-1',
        )}
      >
        <a
          href={props.repoLink}
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({
            variant: 'outline',
            className: 'bg-input hover:border-primary gap-2 font-mono text-xs hover:bg-transparent',
          })}
        >
          <Github />
          Repo
        </a>

        {props.demoLink && (
          <a
            href={props.demoLink}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({
              variant: 'outline',
              className:
                'bg-input hover:border-primary gap-2 font-mono text-xs hover:bg-transparent',
            })}
          >
            <ExternalLinkIcon />
            Demo
          </a>
        )}
      </CardFooter>
    </Card>
  );
}
