import { SectionTitle } from "@/components/ui/SectionTitle";
import type { PortfolioSection } from "@/config/navigation";

export function PlaceholderSection({ id, label, icon }: PortfolioSection) {
  return (
    <section id={id}>
      <SectionTitle title={label} icon={icon} />
    </section>
  );
}
