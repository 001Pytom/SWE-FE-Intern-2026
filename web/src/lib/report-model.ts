export type RiskLevel = "Low" | "Medium" | "High" | "Critical" | "Unspecified";

export type PackageReportParams = {
  ecosystem: string;
  name: string;
  version: string;
};
export type MetricTone = "default" | "success" | "danger" | "muted";

export type MetricIconKey = "tag" | "bug" | "shield" | "gavel" | "category";
export type MetricCardVM = {
  label: string;
  value: string;
  hint?: string;
  icon: MetricIconKey;
  tone?: MetricTone;
};

export type OverviewSectionVM = {
  title: string;
  body: string;
};

export type VulnerabilityVM = {
  id: string;
  summary: string;
  risk: RiskLevel;
  published: string;
  modified: string;
};

export type VersionVM = {
  version: string;
  publishedOn: string;
  isLatest?: boolean;
};

export type LicenseVM = {
  id: string;
  name: string;
  referenceUrl: string;
};

export type PackageReportVM = {
  title: string;
  analyzedAt: string;
  sourceUrl: string;
  sha256: string;
  confidence: string;
  metricCards: MetricCardVM[];
  overview: OverviewSectionVM[];
  vulnerabilities: VulnerabilityVM[];
  versions: VersionVM[];
  licenses: LicenseVM[];
};
