import { cn } from 'cn';
import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';

import type { ExperienceItem } from '@/shared/data/types';
import { useI18n } from '@/shared/i18n/useI18n';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/shared/ui/collapsible';
import { ShowMore } from '@/shared/ui/show-more';

import { SectionHeading } from './section-heading';

const EXP_LIMIT = 4;

export function ExperienceSection() {
  const { ui, data } = useI18n();
  const [expanded, setExpanded] = useState(false);
  const countExp = Math.max(0, data.experience.length - EXP_LIMIT);
  const visibleExp = expanded ? data.experience : data.experience.slice(0, EXP_LIMIT);

  return (
    <section id="experiences" className="section-container">
      <div className="content-container layout">
        <SectionHeading
          index="02"
          title={ui.experience.sectionTitle}
          note={ui.experience.subtitle}
        />

        <div className="mt-8 flex flex-col" aria-label="experiences">
          {visibleExp.map((exp, index) => (
            <ExperienceTimeline
              key={exp.id}
              exp={exp}
              isFirst={index === 0}
              isLast={index === visibleExp.length - 1}
            />
          ))}
        </div>

        <ShowMore
          expanded={expanded}
          hiddenCount={countExp}
          onToggle={() => setExpanded((prev) => !prev)}
        />
      </div>
    </section>
  );
}

// Helper
function ExperienceTimeline({
  exp,
  isFirst,
  isLast,
}: {
  exp: ExperienceItem;
  isFirst: boolean;
  isLast: boolean;
}) {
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

function ExperienceCard({ id, tags = [], highlights = [], ...props }: ExperienceItem) {
  const isTags = tags.length > 0;
  const isHighlights = highlights.length > 0;
  const [open, setOpen] = useState(id === 1 && Boolean(props.description || isHighlights));

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="group w-full">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground font-mono text-xs">{props.timeperiod}</span>
            {props.badge && <Badge className="bg-primary/80 rounded-sm">{props.badge}</Badge>}
          </div>
          <CardTitle className="text-base md:text-lg">{props.jobtitle}</CardTitle>
          <CardDescription>
            <p>{props.workplace}</p>
            {isTags && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="rounded-none font-mono text-[10px]">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </CardDescription>

          {(props.description || isHighlights) && (
            <CardAction>
              <CollapsibleTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={open ? 'Hide details' : 'Show details'}
                  >
                    <ChevronDownIcon
                      className={cn('size-4 transition-transform', open && 'rotate-180')}
                    />
                  </Button>
                }
              />
            </CardAction>
          )}
        </CardHeader>

        <CollapsibleContent className="px-(--card-spacing)">
          <CardContent className="border-border space-y-3 border-t px-0 pt-4">
            <p className="text-muted-foreground text-sm leading-relaxed">{props.description}</p>

            {isHighlights && (
              <ul className="space-y-1.5">
                {highlights.map((item) => (
                  <li key={item} className="text-muted-foreground flex items-start gap-2 text-sm">
                    <span className="bg-primary/70 mt-2 size-1.5 shrink-0 rounded-full" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}
