import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { VersionVM } from "@/lib/report-model";

export function VersionsTable({
  items,
  baseHref,
}: {
  items: VersionVM[];
  baseHref: string;
}) {
  return (
    <div className="font-inter-tight">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-224.75 font-medium text-sm text-muted-foreground-h">
              Version
            </TableHead>
            <TableHead className="w-35  font-medium text-sm text-muted-foreground-h">
              Published On
            </TableHead>
            <TableHead className="w-35.5  font-medium text-sm text-muted-foreground-h" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((v) => (
            <TableRow key={v.version}>
              <TableCell className="font-medium text-xs text-gray-700">
                <div className="flex items-center gap-2">
                  <Badge
                    className="rounded-md"
                    variant="secondary"
                  >
                    <span>{v.version}</span>{" "}
                  </Badge>

                  {v.isLatest ? (
                    <Badge
                      className="rounded-md font-medium bg-teal-100 text-teal-700"
                      variant="secondary"
                    >
                      Latest
                    </Badge>
                  ) : null}
                </div>
              </TableCell>
              <TableCell className="text-foreground-h">
                {v.publishedOn}
              </TableCell>
              <TableCell className="text-right">
                <Link
                  className="text-sm text-primary-h hover:underline"
                  href={`${baseHref}/${v.version}`}
                >
                  View Version
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
