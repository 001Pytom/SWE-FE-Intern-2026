import { Badge } from "@/components/ui/badge";
import type { RiskLevel } from "@/lib/report-model";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  AlertOctagon,
  HelpCircle,
} from "lucide-react";

function classesForRisk(risk: RiskLevel): string {
  switch (risk) {
    case "Low":
      return "bg-cyan-50 text-cyan-700 ";
    case "Medium":
      return "bg-yellow-100 text-yellow-700 ";
    case "High":
      return "bg-pink-100 text-pink-700 ";
    case "Critical":
      return "bg-red-50 text-red-700 ";
    default:
      return "bg-neutral-100 text-slate-600 ";
  }
}

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium",
        classesForRisk(risk)
      )}
    >
      {risk === "Low" && <CheckCircle2 className="h-3 w-3" />}
      {risk === "Medium" && <AlertCircle className="h-3 w-3" />}
      {risk === "High" && <TrendingUp className="h-3 w-3" />}
      {risk === "Critical" && <AlertOctagon className="h-3 w-3" />}
      {!["Low", "Medium", "High", "Critical"].includes(risk) && <HelpCircle className="h-3 w-3" />}
      <span>{risk}</span>
    </Badge>
  );
}
