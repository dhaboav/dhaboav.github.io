import { Badge } from '@/components/ui/badge';
import type { SkillItem } from '../../portfolio-types';

interface TerminalCardProps {
  skills: SkillItem[];
  languanges: SkillItem[];
}

export function TerminalCard({ skills, languanges }: TerminalCardProps) {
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
          <p>dhammiko-bodhi-avatara — open to collaborations</p>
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
            {languanges.flatMap((item) =>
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
