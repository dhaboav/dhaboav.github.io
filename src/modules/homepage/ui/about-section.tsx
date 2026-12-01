import profileImage from '@resources/assets/profile.avif';

import { personalData } from '@/shared/data/index';
import { useI18n } from '@/shared/i18n/useI18n';

import { SectionHeading } from './section-heading';

export function AboutSection() {
  const { ui, data } = useI18n();
  const { subtitle, sectionTitle, labels } = ui.about;
  const t = data.about;
  const about = [
    { label: labels.location, value: t.data.location },
    { label: labels.focus, value: t.data.focus },
    { label: labels.currentWork, value: t.data.currentWork },
    { label: labels.availability, value: t.data.availability },
  ];

  return (
    <section id="about" className="section-container">
      <div className="content-container layout">
        <SectionHeading index="01" title={sectionTitle} note={subtitle} />
        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:items-start">
          <div aria-label="profile">
            <img
              src={profileImage}
              alt={personalData.brandName}
              loading="eager"
              fetchPriority="high"

              width={640}
              height={480}
              onContextMenu={(e) => e.preventDefault()}
              className="border-border mx-auto h-full w-full overflow-hidden rounded-lg border object-cover md:max-w-xs"
            />
            <p className="text-muted-foreground mt-3 font-mono text-xs">
              <span className="text-primary">$</span> whoami — {personalData.name}
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-3xl font-medium tracking-tight">{t.subtitle}</h2>
            <div className="text-muted-foreground mb-4 text-base leading-relaxed">
              <p>{t.description}</p>
            </div>

            <EditorCard data={about} />
          </div>
        </div>
      </div>
    </section>
  );
}

// Helper
function EditorCard({
  data,
}: {
  data: {
    label: string;
    value: string;
  }[];
}) {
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
        {data.map((item) => (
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
