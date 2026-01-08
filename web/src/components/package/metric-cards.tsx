import { Card, CardContent } from "@/components/ui/card";
import type { MetricCardVM } from "@/lib/report-model";

export function MetricCards({ items }: { items: MetricCardVM[] }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5 font-inter-tight">
      {items.map((it) => (
        <Card
          key={it.label}
          className="rounded-[4px] border border-border-h bg-white p-4"
        >
          <div className=" text-slate-500"> {it.label}</div>
          <div className=" text-3xl font-medium text-foreground-h">
            {it.value}
          </div>
          {it.hint ? (
            <div className="text-3xl font-medium text-foreground-h">
              {it.hint}
            </div>
          ) : null}
        </Card>
      ))}
    </div>
  );
}
