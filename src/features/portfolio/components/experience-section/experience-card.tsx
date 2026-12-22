'use client';

import { cn } from 'cn';
import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import type { ExperienceItem } from '@/features/portfolio/portfolio-types';

export function ExperienceCard({ id, tags = [], highlights = [], ...props }: ExperienceItem) {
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
