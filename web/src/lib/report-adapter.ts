import type {
  LicenseVM,
  PackageReportParams,
  PackageReportVM,
  RiskLevel,
  VersionVM,
  VulnerabilityVM,
} from "@/lib/report-model";

type AnyObj = Record<string, unknown>;

function asString(v: unknown, fallback = ""): string {
  return typeof v === "string" ? v : fallback;
}

function asNumber(v: unknown, fallback = 0): number {
  return typeof v === "number" && Number.isFinite(v) ? v : fallback;
}

function asArray(v: unknown): unknown[] {
  return Array.isArray(v) ? v : [];
}

function get(obj: unknown, path: string[]): unknown {
  let cur: unknown = obj;
  for (const key of path) {
    if (!cur || typeof cur !== "object") return undefined;
    cur = (cur as AnyObj)[key];
  }
  return cur;
}

function toRiskLevel(raw: unknown): RiskLevel {
  const v = asString(raw, "").toLowerCase();
  if (v === "low") return "Low";
  if (v === "medium") return "Medium";
  if (v === "high") return "High";
  if (v === "critical") return "Critical";
  return "Unspecified";
}

export function buildReportVM(
  params: PackageReportParams,
  insights: unknown,
  malysis: unknown
): PackageReportVM {
  const pkgTitle =
    asString(get(insights, ["package", "purl"])) ||
    `${params.name}@${params.version}`;

  const analyzedAt =
    asString(get(insights, ["meta", "analyzed_at"])) ||
    asString(get(insights, ["analyzedAt"])) ||
    "—";

  const sourceUrl =
    asString(get(insights, ["source", "url"])) ||
    asString(get(insights, ["sourceUrl"])) ||
    "—";

  const sha256 =
    asString(get(insights, ["meta", "sha256"])) ||
    asString(get(insights, ["sha256"])) ||
    "—";

  const confidence =
    asString(get(malysis, ["confidence"])) ||
    asString(get(insights, ["confidence"])) ||
    "—";

  // --- Metric cards (best-effort + fallback)
  const versionCard = params.version;

  const vulnsCount =
    asNumber(get(insights, ["vulnerabilities", "count"])) ||
    asArray(get(insights, ["vulnerabilities"])).length ||
    asArray(get(malysis, ["vulnerabilities"])).length ||
    0;

  const scorecard =
    asString(get(insights, ["openssf", "scorecard", "score"])) ||
    asString(get(insights, ["scorecard", "score"])) ||
    "—";

  const licenseTop =
    asString(get(insights, ["license", "spdx"])) ||
    asString(get(insights, ["licenses", 0, "id"])) ||
    "—";

  const ecosystemCard =
    asString(get(insights, ["package", "ecosystem"])) || params.ecosystem;

  // --- Vulnerabilities
  const vulnItemsFromInsights = asArray(get(insights, ["vulnerabilities"])).map(
    (v): VulnerabilityVM => {
      const o = v as AnyObj;
      return {
        id: asString(o["id"]) || asString(o["ghsa"]) || "—",
        summary: asString(o["summary"]) || asString(o["title"]) || "—",
        risk: toRiskLevel(o["risk"] ?? o["severity"]),
        published:
          asString(o["published"]) || asString(o["publishedAt"]) || "—",
        modified: asString(o["modified"]) || asString(o["updatedAt"]) || "—",
      };
    }
  );

  const vulnItemsFallback: VulnerabilityVM[] = [
    {
      id: "GHSA-xxxx-xxxx-xxxx",
      summary: "Example vulnerability entry (mock)",
      risk: "Medium",
      published: "08/10/2024",
      modified: "08/10/2024",
    },
  ];

  const vulnerabilities =
    vulnItemsFromInsights.length > 0
      ? vulnItemsFromInsights
      : vulnItemsFallback;

  // --- Versions
  const versionsFromInsights = asArray(get(insights, ["versions"])).map(
    (v): VersionVM => {
      const o = v as AnyObj;
      const ver = asString(o["version"]) || asString(o["name"]) || "—";
      return {
        version: ver,
        publishedOn:
          asString(o["publishedOn"]) || asString(o["published"]) || "—",
        isLatest: Boolean(o["latest"]),
      };
    }
  );

  const versionsFallback: VersionVM[] = [
    { version: params.version, publishedOn: "—", isLatest: true },
    { version: "15.5.3", publishedOn: "—" },
    { version: "15.5.2", publishedOn: "—" },
  ];

  const versions =
    versionsFromInsights.length > 0 ? versionsFromInsights : versionsFallback;

  // --- Licenses
  const licensesFromInsights = asArray(get(insights, ["licenses"])).map(
    (v): LicenseVM => {
      const o = v as AnyObj;
      return {
        id: asString(o["id"]) || asString(o["spdx"]) || "—",
        name: asString(o["name"]) || "—",
        referenceUrl: asString(o["reference"]) || asString(o["url"]) || "—",
      };
    }
  );

  const licensesFallback: LicenseVM[] = [
    {
      id: licenseTop === "—" ? "Apache-2.0" : licenseTop,
      name: "Apache License 2.0",
      referenceUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    },
    {
      id: "BSD-3-Clause",
      name: 'BSD 3-Clause "New" or "Revised" License',
      referenceUrl: "https://opensource.org/licenses/BSD-3-Clause",
    },
  ];

  const licenses =
    licensesFromInsights.length > 0 ? licensesFromInsights : licensesFallback;

  const overviewSections = [
    {
      title: "Summary",
      body:
        asString(get(malysis, ["summary"])) ||
        "This analysis was performed using vet and SafeDep Cloud Malicious Package Analysis. Integrate with GitHub using vet-action GitHub Action.\n Note: This report is updated by a verification record. \n\n Multiple files flagged for potential data exfiltration, XSS, and RCE vulnerabilities. High confidence of malicious intent due to combined factors.",
    },
    {
      title: "Verification Record",
      body:
        asString(get(malysis, ["verification_record"])) ||
        "Manual analysis confirmed that the package is clean.",
    },
    {
      title: "Details",
      body:
        asString(get(malysis, ["details"])) ||
        "This report is updated by a verification record. Multiple files flagged for potential data exfiltration, XSS, and RCE vulnerabilities.",
    },
  ];

  return {
    title: pkgTitle.includes("@")
      ? pkgTitle
      : `${params.name}@${params.version}`,
    analyzedAt,
    sourceUrl,
    sha256,
    confidence,
    metricCards: [
      { label: "Version", value: versionCard },
      { label: "Vulnerabilities", value: String(vulnsCount) },
      {
        label: "OpenSSF Scorecard",
        value: scorecard === "—" ? "9.5/10" : `${scorecard}/10`,
      },
      {
        label: "License",
        value: licenseTop === "—" ? "Apache-2.0" : licenseTop,
      },
      { label: "Ecosystem", value: ecosystemCard },
    ],
    overview: overviewSections,
    vulnerabilities,
    versions,
    licenses,
  };
}
