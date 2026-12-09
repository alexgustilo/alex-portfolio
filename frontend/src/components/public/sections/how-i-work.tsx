import SectionHeading from "@/components/shared/section-heading";
import { Search, LayoutGrid, Code2, Bug, RefreshCw } from "lucide-react";

const steps = [
  { title: "Understand", Icon: Search },
  { title: "Plan", Icon: LayoutGrid },
  { title: "Develop", Icon: Code2 },
  { title: "Test", Icon: Bug },
  { title: "Improve", Icon: RefreshCw },
];

export default function HowIWork() {
  return (
    <section id="how-i-work" className="section-padding">
      <div className="container">
        <SectionHeading label="WORKFLOW" title="How I Work" />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {steps.map(({ title, Icon }, index) => (
            <div key={title} className="portfolio-card flex flex-col items-center gap-4 p-6 text-center">
              <span className="text-xs font-bold text-primary">0{index + 1}</span>
              <Icon size={28} strokeWidth={1.6} className="text-primary" />
              <h3 className="text-sm font-semibold">{title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
