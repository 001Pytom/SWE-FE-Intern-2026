"use server";

import { readMockJson } from "@/lib/mocks";
import { buildReportVM } from "@/lib/report-adapter";
import type { PackageReportParams, PackageReportVM } from "@/lib/report-model";

export async function getPackageReport(params: PackageReportParams): Promise<PackageReportVM> {
  const [insights, malysis] = await Promise.all([
    readMockJson("insights-sample.json"),
    readMockJson("malysis-sample.json"),
  ]);

  return buildReportVM(params, insights, malysis);
}