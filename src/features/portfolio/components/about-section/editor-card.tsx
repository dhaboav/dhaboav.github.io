const aboutData = [
  { label: 'location', value: 'Banyuwangi, Indonesia' },
  { label: 'focus', value: 'Full-Stack Web Development' },
  { label: 'current', value: 'Building web apps with Next.js and PostgreSQL' },
  { label: 'availability', value: 'Full-time roles / Freelance' },
];

export function EditorCard() {
  return (
    <div className="border-border bg-card min-w-0 overflow-hidden border">
      <div className="border-border flex items-center border-b" aria-label="editor-tab">
        <div className="border-border bg-background border-b-primary flex shrink-0 items-center gap-2 border-r border-b-2 p-3">
          <span className="text-xs font-bold text-blue-400">TS</span>
          <span className="text-xs lg:text-sm">status.ts</span>
        </div>
      </div>

      <div
        className="space-y-1 p-4 font-mono text-xs leading-relaxed lg:text-[13px]"
        aria-label="editor=content"
      >
        {aboutData.map((item) => (
          <div key={item.label} className="grid lg:grid-cols-[20%_1fr]">
            <p className="text-foreground min-w-0 wrap-break-word">
              <span className="text-primary">$</span> {item.label}
            </p>

            <span className="text-muted-foreground min-w-0 wrap-break-word">{item.value}</span>
          </div>
        ))}
        <p className="text-muted-foreground">
          <span className="text-primary">$</span> <span className="blink-cursor">▍</span>
        </p>
      </div>
    </div>
  );
}
