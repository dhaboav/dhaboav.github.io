import { cn } from 'cn';
import { ChevronDownIcon } from 'lucide-react';

import { useI18n } from '@/shared/i18n/useI18n';
import { Button } from '@/shared/ui/button';

interface ShowMoreProps {
  expanded: boolean;
  hiddenCount: number;
  onToggle: () => void;
}

export function ShowMore({ expanded, hiddenCount, onToggle }: ShowMoreProps) {
  if (hiddenCount <= 0 && !expanded) return null;
  const { ui } = useI18n();
  const { showMore } = ui;
  const label = expanded ? showMore.collapse : `${showMore.expand} (${hiddenCount})`;

  return (
    <div className="mt-6 flex flex-col items-center gap-3">
      <span className="via-border h-px w-full bg-linear-to-r from-transparent to-transparent" />
      <Button
        variant="ghost"
        onClick={onToggle}
        aria-expanded={expanded}
        className="inline-flex items-center font-mono text-xs"
      >
        <span>{label}</span>
        <ChevronDownIcon className={cn('transition-transform', expanded && 'rotate-180')} />
      </Button>
    </div>
  );
}
