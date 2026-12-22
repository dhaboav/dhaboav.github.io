import { cn } from 'cn';
import { ExternalLinkIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Github } from '@/components/ui/sns-icon';
import type { ProjectItem } from '@/features/portfolio/portfolio-types';

export function ProjectCard({ ...props }: ProjectItem) {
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
          props.demoURL ? 'grid-cols-2' : 'grid-cols-1',
        )}
      >
        <a
          href={props.repoURL ?? ''}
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

        {props.demoURL && (
          <a
            href={props.demoURL}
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
