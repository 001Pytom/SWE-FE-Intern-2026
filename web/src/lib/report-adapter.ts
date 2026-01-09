import type {
  LicenseVM,
  MetricCardVM,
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

function asArray(v: unknown): unknown[] {
  return Array.isArray(v) ? v : [];
}

function get(obj: unknown, path: (string | number)[]): unknown {
  let cur: unknown = obj;
  for (const key of path) {
    if (!cur || typeof cur !== "object") return undefined;
    cur = (cur as AnyObj)[String(key)];
  }
  return cur;
}

function normalizeIsoDate(iso: unknown): string {
  const s = asString(iso, "");
  if (!s) return "—";
  const d = s.split("T")[0];
  return d || s;
}

function toRiskLevel(raw: unknown): RiskLevel {
  const v = asString(raw, "").toLowerCase();
  if (v.includes("critical")) return "Critical";
  if (v.includes("high")) return "High";
  if (v.includes("medium")) return "Medium";
  if (v.includes("low")) return "Low";
  return "Unspecified";
}

function pickRiskFromSeverities(severities: unknown): RiskLevel {
  const items = asArray(severities).map((x) => x as AnyObj);

  const v4 = items.find((s) => asString(s["type"]).includes("CVSS_V4"));
  if (v4) return toRiskLevel(v4["risk"]);

  const v3 = items.find((s) => asString(s["type"]).includes("CVSS_V3"));
  if (v3) return toRiskLevel(v3["risk"]);

  // fallback: worst-case
  const order: Record<RiskLevel, number> = {
    Critical: 4,
    High: 3,
    Medium: 2,
    Low: 1,
    Unspecified: 0,
  };

  let best: RiskLevel = "Unspecified";
  for (const s of items) {
    const r = toRiskLevel(s["risk"]);
    if (order[r] > order[best]) best = r;
  }
  return best;
}

function formatScorecard(score: unknown): string {
  if (typeof score === "number") return `${score.toFixed(1)}/10`;
  const s = asString(score, "");
  const n = Number(s);
  if (Number.isFinite(n)) return `${n.toFixed(1)}/10`;
  return "—";
}

function formatConfidence(raw: unknown): string {
  const s = asString(raw, "");
  if (!s) return "—";
  const lower = s.toLowerCase();
  if (lower.includes("high")) return "High";
  if (lower.includes("medium")) return "Medium";
  if (lower.includes("low")) return "Low";
  return s;
}

function semverKey(v: string): number[] {
  const core = v.split("-")[0].split("+")[0];
  return core.split(".").map((x) => {
    const n = Number(x);
    return Number.isFinite(n) ? n : -1;
  });
}

function semverDesc(a: string, b: string): number {
  const ak = semverKey(a);
  const bk = semverKey(b);
  const len = Math.max(ak.length, bk.length);
  for (let i = 0; i < len; i++) {
    const av = ak[i] ?? 0;
    const bv = bk[i] ?? 0;
    if (av !== bv) return bv - av;
  }
  return 0;
}

function looksLikeVersion(s: string): boolean {
  // will accepts: 1.2.3, 1.2.3-beta.1, v1.2.3
  return /^v?\d+\.\d+(\.\d+)?([\-+][0-9A-Za-z.-]+)?$/.test(s.trim());
}

function normalizeVersionList(input: unknown[]): string[] {
  const out: string[] = [];
  for (const item of input) {
    if (typeof item === "string") {
      out.push(item);
      continue;
    }
    if (item && typeof item === "object") {
      const o = item as Record<string, unknown>;
      const v =
        (typeof o.version === "string" && o.version) ||
        (typeof o.name === "string" && o.name);
      if (v) out.push(v);
    }
  }
  return out;
}

function extractAvailableVersions(insightRoot: unknown): string[] {
  const av = get(insightRoot, ["availableVersions"]);
  if (!av) return [];

  if (Array.isArray(av)) return normalizeVersionList(av);

  if (typeof av === "object") {
    const o = av as Record<string, unknown>;

    for (const key of ["versions", "items", "values", "list"]) {
      const v = o[key];
      if (Array.isArray(v)) return normalizeVersionList(v);
    }

    const nested = o["versions"];
    if (nested && typeof nested === "object" && !Array.isArray(nested)) {
      const keys = Object.keys(nested as Record<string, unknown>);
      const versionKeys = keys.filter(looksLikeVersion);
      if (versionKeys.length > 0) return versionKeys;
    }

    const keys = Object.keys(o);
    const versionKeys = keys.filter(looksLikeVersion);
    if (versionKeys.length > 0) return versionKeys;
  }

  if (typeof av === "string") {
    const tokens = av
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const versions = tokens.filter(looksLikeVersion);
    if (versions.length > 0) return versions;
  }

  return [];
}

export function buildReportVM(
  params: PackageReportParams,
  insights: unknown,
  malysis: unknown
): PackageReportVM {
  const insightRoot = get(insights, ["insight"]);
  const pkg = get(insights, ["packageVersion", "package"]);
  const project0 = get(insightRoot, ["projectInsights", 0, "project"]);
  const scorecardScore = get(insightRoot, [
    "projectInsights",
    0,
    "scorecard",
    "score",
  ]);
  const lic0 = get(insightRoot, ["licenses", "licenses", 0]);

  const malReport = get(malysis, ["report"]) ?? malysis;

  const name = asString(get(pkg, ["name"])) || params.name;
  const version =
    asString(get(insights, ["packageVersion", "version"])) || params.version;
  const title = `${name}@${version}`;

  const analyzedAt =
    asString(get(malReport, ["analyzedAt"])) ||
    asString(get(insights, ["meta", "analyzed_at"])) ||
    "—";

  const sourceUrl =
    asString(get(malReport, ["target", "origin"])) ||
    asString(get(project0, ["url"])) ||
    asString(get(project0, ["name"])) ||
    "—";

  const sha256 =
    asString(get(malReport, ["target", "sha256"])) ||
    asString(get(insights, ["meta", "sha256"])) ||
    "—";

  const confidence =
    formatConfidence(get(malReport, ["inference", "confidence"])) ||
    formatConfidence(get(insights, ["confidence"])) ||
    "—";

  // Vulnerabili ties
  const liveVulns = asArray(get(insightRoot, ["vulnerabilities"]));
  const vulnerabilities: VulnerabilityVM[] = liveVulns.map(
    (v): VulnerabilityVM => {
      const o = v as AnyObj;
      const idObj = o["id"] as AnyObj | undefined;
      const id = asString(get(idObj, ["value"])) || "—";

      return {
        id,
        summary: asString(o["summary"]) || "—",
        risk: pickRiskFromSeverities(o["severities"]),
        published: normalizeIsoDate(o["publishedAt"]),
        modified: normalizeIsoDate(o["modifiedAt"]),
      };
    }
  );

  // Licenses
  const licenseId = asString(get(lic0, ["licenseId"])) || "—";
  const licenses: LicenseVM[] = (() => {
    const live = asArray(get(insightRoot, ["licenses", "licenses"]));
    if (live.length > 0) {
      return live.map((l) => {
        const o = l as AnyObj;
        const id = asString(o["licenseId"]) || "—";
        return { id, name: id, referenceUrl: "—" };
      });
    }
    return [{ id: licenseId, name: licenseId, referenceUrl: "—" }];
  })();

  // Versions all the version there
  const allVersions = extractAvailableVersions(insightRoot);

  const uniq = new Set<string>();
  for (const v of allVersions) {
    const trimmed = v.trim();
    if (trimmed) uniq.add(trimmed);
  }
  uniq.add(version);

  const versionsSorted = Array.from(uniq).sort(semverDesc);

  const latest = versionsSorted[0] ?? version;
  const publishedCurrent = normalizeIsoDate(
    get(insightRoot, ["packagePublishedAt"])
  );

  const versions: VersionVM[] = versionsSorted.map((v) => ({
    version: v,
    // show for current version if present
    publishedOn: v === version ? publishedCurrent : "—",
    isLatest: v === latest,
  }));

  // Metric cards
  const metricCards: MetricCardVM[] = [
    { label: "Version", value: version, icon: "tag", tone: "default" },
    {
      label: "Vulnerabilities",
      value: String(vulnerabilities.length),
      icon: "bug",
      tone:  "default",
    },
    {
      label: "OpenSSF Scorecard",
      value: formatScorecard(scorecardScore),
      icon: "shield",
      tone: "success",
    },
    { label: "License", value: licenseId, icon: "gavel", tone: "default" },
    {
      label: "Ecosystem",
      value: params.ecosystem,
      icon: "category",
      tone: "default",
    },
  ];

  // Overview
  const inferSummary = asString(get(malReport, ["inference", "summary"]));
  const inferDetails = asString(get(malReport, ["inference", "details"]));
  const downloadsMonthly = asString(
    get(malReport, ["packageMetrics", "downloads", "monthly"])
  );
  const maintainers = asString(
    get(malReport, ["packageMetrics", "maintainersCount"])
  );
  const ghUrl = asString(get(project0, ["url"]));

  const overview = [
    { title: "Summary", body: inferSummary || "—" },
    { title: "Verification Record", body: inferDetails || "—" },
    {
      title: "Details",
      body:
        [
          ghUrl ? `Project: ${ghUrl}` : null,
          downloadsMonthly ? `Monthly downloads: ${downloadsMonthly}` : null,
          maintainers ? `Maintainers: ${maintainers}` : null,
        ]
          .filter(Boolean)
          .join("\n") || "—",
    },
  ];

  return {
    title,
    analyzedAt,
    sourceUrl,
    sha256,
    confidence,
    metricCards,
    overview,
    vulnerabilities,
    versions,
    licenses,
  };
}
