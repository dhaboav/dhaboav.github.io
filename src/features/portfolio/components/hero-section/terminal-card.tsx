'use client';

import { useQuery } from '@tanstack/react-query';

import { Badge } from '@/components/ui/badge';
import appConfig from '@/config/app-config';
import { getSkillsAction } from '@/features/portfolio/portfolio-actions';
import type { SkillItem } from '@/features/portfolio/portfolio-types';

const allowedCategories = ['Backend', 'Web', 'Database', 'Tools'];
const nameSlug = appConfig.personal.name.toLowerCase().replaceAll(' ', '-');

export function TerminalCard({ initialData }: { initialData: SkillItem[] }) {
  const { data } = useQuery({
    queryKey: ['skills'],
    queryFn: getSkillsAction,
    initialData,
    staleTime: 5 * 60 * 1000,
  });

  const skills = data.filter((item) => allowedCategories.includes(item.category));
  const langs = data.filter((item) => item.category === 'Languages');

  return (
    <div className="border-border bg-card rounded-lg border">
      <div
        className="border-border flex items-center gap-2 border-b px-4 py-3"
        aria-label="Terminal Window"
      >
        <span className="h-3 w-3 rounded-full bg-red-500/70" />
        <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
        <span className="h-3 w-3 rounded-full bg-green-500/70" />
        <span className="text-muted-foreground ml-2 font-mono text-xs">~/stack.zsh</span>
      </div>

      <div className="space-y-4 p-4 font-mono text-[13px] leading-relaxed">
        <div>
          <p className="text-muted-foreground">
            <span className="text-primary">$</span> whoami
          </p>
          <p>{nameSlug} — open to collaborations</p>
        </div>

        <div>
          <p className="text-muted-foreground">
            <span className="text-primary">$</span> ls tech-stack
          </p>

          <div className="flex flex-col gap-1">
            {skills.map((skill) => (
              <TechStack key={skill.category} {...skill} />
            ))}
          </div>
        </div>

        <div>
          <p className="text-muted-foreground">
            <span className="text-primary">$</span> ls languages
          </p>

          <div className="flex flex-wrap gap-2">
            {langs.flatMap((item) =>
              item.stack.map((language) => (
                <Badge key={language} className="bg-primary/20 text-primary rounded-none">
                  {language}
                </Badge>
              )),
            )}
          </div>
        </div>

        <p className="text-muted-foreground">
          <span className="text-primary">$</span> <span className="blink-cursor">▍</span>
        </p>
      </div>
    </div>
  );
}

function TechStack({ category, stack }: SkillItem) {
  return (
    <div className="grid items-start md:grid-cols-[20%_1fr] md:items-center">
      <p className="min-w-0 wrap-break-word">{category}:</p>
      <div className="flex min-w-0 flex-wrap gap-2">
        {stack.map((item) => (
          <Badge key={item} className="bg-primary/20 text-primary rounded-none">
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}
