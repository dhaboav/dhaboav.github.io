import { cn } from 'cn';

import type { ExperienceItem } from '@/features/portfolio/portfolio-types';

import { ExperienceCard } from './experience-card';

interface ExperienceTimelineProps {
  exp: ExperienceItem;
  isFirst: boolean;
  isLast: boolean;
}

export function ExperienceTimeline({ exp, isFirst, isLast }: ExperienceTimelineProps) {
  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <span
          className={cn(
            'mt-1.5 size-3 shrink-0 rounded-full',
            isFirst ? 'bg-primary' : 'bg-secondary',
          )}
          aria-hidden="true"
        />
        {!isLast && <span className="bg-border w-px flex-1" aria-hidden="true" />}
      </div>

      <div className={cn('min-w-0 flex-1', !isLast && 'pb-6')}>
        <ExperienceCard {...exp} />
      </div>
    </div>
  );
}
