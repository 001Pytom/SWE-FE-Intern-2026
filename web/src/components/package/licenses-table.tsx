import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { LicenseVM } from "@/lib/report-model";

export function LicensesTable({ items }: { items: LicenseVM[] }) {
  return (
    <div className="">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[485px] font-medium text-sm text-muted-foreground-h">License ID</TableHead>
            <TableHead className=" w-[300px] font-medium text-sm text-muted-foreground-h">License Name</TableHead>
            <TableHead className="w-[400px] font-medium text-sm text-muted-foreground-h">Reference URL</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((l) => (
            <TableRow key={`${l.id}-${l.referenceUrl}`}>
              <TableCell className="text-foreground-h">{l.id}</TableCell>
              <TableCell className="text-foreground-h">{l.name}</TableCell>
              <TableCell className="text-foreground-h">
                <a className="hover:underline" href={l.referenceUrl} target="_blank" rel="noreferrer">
                  {l.referenceUrl}
                </a>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}