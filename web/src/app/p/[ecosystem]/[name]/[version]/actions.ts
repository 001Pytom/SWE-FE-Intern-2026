"use server";

import "server-only";

import { readMockJson } from "@/lib/mocks";
import { buildReportVM } from "@/lib/report-adapter";
import type { PackageReportParams, PackageReportVM } from "@/lib/report-model";

import { getSafeDepClients } from "@/lib/client";
import { toEcosystemEnum } from "@/lib/ecosystem";

async function readMockInsights() {
  return readMockJson("insights-sample.json");
}

async function readMockMalysis() {
  return readMockJson("malysis-sample.json");
}

export async function getPackageReport(
  params: PackageReportParams
): Promise<PackageReportVM> {
  const ecosystemEnum = toEcosystemEnum(params.ecosystem);

  try {
    const { insights, malysis } = getSafeDepClients();

    const [insightsRes, malysisRes] = await Promise.allSettled([
      insights.getPackageVersionInsight({
        packageVersion: {
          package: {
            ecosystem: ecosystemEnum,
            name: params.name,
          },
          version: params.version,
        },
      }),
      malysis.queryPackageAnalysis({
        target: {
          packageVersion: {
            package: {
              ecosystem: ecosystemEnum,
              name: params.name,
            },
            version: params.version,
          },
        },
      }),
    ]);
    const insightsJson =
      insightsRes.status === "fulfilled"
        ? insightsRes.value.toJson()
        : await readMockInsights();

    // console.log(insightsJson);
    const malysisJson =
      malysisRes.status === "fulfilled"
        ? malysisRes.value.toJson()
        : await readMockMalysis();
    // console.log(malysisJson);
    // console.log(typeof insightsJson.insight.availableVersions);
    return buildReportVM(params, insightsJson, malysisJson);
  } catch {
    const [insightsJson, malysisJson] = await Promise.all([
      readMockInsights(),
      readMockMalysis(),
    ]);
    return buildReportVM(params, insightsJson, malysisJson);
  }
}
