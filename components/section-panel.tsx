import type { ReactNode } from "react";

type SectionPanelProps = {
  title: string;
  eyebrow?: string;
  children: ReactNode;
};

export function SectionPanel({ title, eyebrow, children }: SectionPanelProps) {
  return (
    <section className="section-panel">
      <div className="section-heading">
        {eyebrow ? <span>{eyebrow}</span> : null}
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}
