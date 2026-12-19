import type { LucideIcon } from "lucide-react";

type SectionTitleProps = {
  title: string;
  icon: LucideIcon;
};

export function SectionTitle({ title, icon: Icon }: SectionTitleProps) {
  return (
    <div className="section-title">
      <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
      <h2>{title}</h2>
    </div>
  );
}
