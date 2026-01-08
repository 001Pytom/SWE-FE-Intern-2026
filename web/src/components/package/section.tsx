import type { OverviewSectionVM } from "@/lib/report-model";

export function Section({
  section,
  active = false,
}: {
  section: OverviewSectionVM;
  active?: boolean;
}) {
  return (
    <div className="group py-6 flex gap-4 font-inter-tight cursor-pointer">
      <div
        className={`
          w-1 shrink-0 rounded-full transition-colors
          ${active ? "bg-primary-h" : "bg-border-h"}
          group-hover:bg-primary-h
        `}
      />

      <div className="space-y-2">
        <h3 className="text-xl font-medium text-neutral-12">
          {section.title}
        </h3>

        <div className=" leading-6 text-slate-500 whitespace-pre-line">
          {section.body}
        </div>
      </div>
    </div>
  );
}
