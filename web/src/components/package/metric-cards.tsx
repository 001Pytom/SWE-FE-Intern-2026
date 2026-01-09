import { Card } from "@/components/ui/card";
import type {
  MetricCardVM,
  MetricIconKey,
  MetricTone,
} from "@/lib/report-model";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import BugReportOutlinedIcon from "@mui/icons-material/BugReportOutlined";
import CardMembershipIcon from "@mui/icons-material/CardMembership";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import PublicIcon from "@mui/icons-material/Public";
import IconCover from "../IconCover";

function iconFor(key: MetricIconKey) {
  switch (key) {
    case "tag":
      return (
        <InfoOutlinedIcon className="text-primary-h" sx={{ fontSize: 16 }} />
      );
    case "bug":
      return (
        <BugReportOutlinedIcon className="text-red-700" sx={{ fontSize: 16 }} />
      );
    case "shield":
      return (
        <CardMembershipIcon className="text-primary-h" sx={{ fontSize: 16 }} />
      );
    case "gavel":
      return (
        <WorkspacePremiumIcon
          className="text-primary-h"
          sx={{ fontSize: 16 }}
        />
      );
    case "category":
      return <PublicIcon className="text-primary-h" sx={{ fontSize: 16 }} />;
    default:
      return null;
  }
}

function valueClassFor(tone: MetricTone | undefined) {
  switch (tone) {
    case "success":
      return "text-emerald-600";
    case "danger":
      return "text-red-600";
    case "muted":
      return "text-slate-600";
    default:
      return "text-foreground-h";
  }
}
export function MetricCards({ items }: { items: MetricCardVM[] }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5 font-inter-tight">
      {items.map((it) => (
        <Card
          key={it.label}
          className="rounded-[4px] border border-border-h bg-white p-4"
        >
          <div className="flex items-center gap-2 text-slate-500">
            <IconCover>{iconFor(it.icon)}</IconCover>
            <span>{it.label}</span>
          </div>

          <div className={`text-3xl font-medium ${valueClassFor(it.tone)}`}>
            {it.value}
          </div>

          {it.hint ? (
            <div className="mt-1 text-sm text-slate-500">{it.hint}</div>
          ) : null}
        </Card>
      ))}
    </div>
  );
}
