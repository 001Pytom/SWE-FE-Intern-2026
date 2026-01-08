import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { VulnerabilityVM } from "@/lib/report-model";
import { RiskBadge } from "@/components/package/risk-badge";

export function VulnerabilitiesTable({ items }: { items: VulnerabilityVM[] }) {
  return (
    <div className="font-inter-tight">
      {/* gve table heigh of 50% */}
      <Table  >
        <TableHeader>
          <TableRow>
            <TableHead className="w-105.25 font-medium text-sm text-muted-foreground-h">
              Vulnerability ID
            </TableHead>
            <TableHead className="w-99 font-medium text-sm text-muted-foreground-h">
              Summary
            </TableHead>
            <TableHead className="w-30 font-medium text-sm text-muted-foreground-h ">
              Risk
            </TableHead>
            <TableHead className="w-31  font-medium text-sm text-muted-foreground-h ">
              Published
            </TableHead>
            <TableHead className="w-31 font-medium text-sm text-muted-foreground-h  ">
              Modified
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((v) => (
            <TableRow key={`${v.id}-${v.published}`}>
              <TableCell className="text-sm text-foreground-h">
                {v.id}
              </TableCell>
              <TableCell className="text-foreground-h">{v.summary}</TableCell>
              <TableCell>
                <RiskBadge risk={v.risk} />
              </TableCell>
              <TableCell className="text-foreground-h">{v.published}</TableCell>
              <TableCell className="text-foreground-h">{v.modified}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
