import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getPackageReport } from "./actions";
import { TopBar } from "@/components/package/top-bar";
import { PackageHeader } from "@/components/package/package-header";
import { MetricCards } from "@/components/package/metric-cards";
import { Section } from "@/components/package/section";
import { VulnerabilitiesTable } from "@/components/package/vulnerabilities-table";
import { VersionsTable } from "@/components/package/versions-table";
import { LicensesTable } from "@/components/package/licenses-table";
import type { PackageReportParams } from "@/lib/report-model";

export const runtime = "nodejs";
export const revalidate = 60;

export default async function PackagePage({
  params,
}: {
  params: Promise<PackageReportParams>;
}) {
  const { ecosystem, name, version } = await params;
  const report = await getPackageReport({ ecosystem, name, version });

  const baseHref = `/p/${encodeURIComponent(ecosystem)}/${encodeURIComponent(
    name
  )}`;

  return (
    <div className="min-h-screen bg-background-h">
      <div className="mx-auto w-full max-w-300 px-4 py-8">
        <div className="space-y-6">
          <TopBar />

          <div className="rounded-[0.2rem] border border-border-h">
            <div className="border border-border-h bg-slate-50 py-4 px-6 space-y-6">
              <PackageHeader
                title={report.title}
                analyzedAt={report.analyzedAt}
                sourceUrl={report.sourceUrl}
                sha256={report.sha256}
                confidence={report.confidence}
              />
              <MetricCards items={report.metricCards} />
            </div>
            <div className="">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="px-2 ">
                  <TabsTrigger
                    value="overview"
                    className="text-muted-foreground-h font-medium text-sm data-[state=active]:text-foreground-h"
                  >
                    Overview
                  </TabsTrigger>
                  <TabsTrigger
                    value="vulnerabilities"
                    className="text-muted-foreground-h font-medium text-sm data-[state=active]:text-foreground-h cursor-pointer"
                  >
                    Vulnerabilities
                  </TabsTrigger>
                  <TabsTrigger
                    className="text-muted-foreground-h font-medium text-sm data-[state=active]:text-foreground-h cursor-pointer"
                    value="versions"
                  >
                    Versions
                  </TabsTrigger>
                  <TabsTrigger
                    className="text-muted-foreground-h font-medium text-sm data-[state=active]:text-foreground-h cursor-pointer"
                    value="license"
                  >
                    License
                  </TabsTrigger>
                </TabsList>
                {/* we only want padding for overview, first tab */}

                <div className={`bg-white w-full min-h-[70vh] `}>
                  {/*   ${"px-48 py-12"}  */}
                  <TabsContent
                    value="overview"
                    className=" space-y-6 h-full px-48 py-12"
                  >
                    {report.overview.map((s) => (
                      <Section key={s.title} section={s} />
                    ))}
                  </TabsContent>

                  <TabsContent
                    value="vulnerabilities"
                    className="h-full  overflow-auto"
                  >
                    <VulnerabilitiesTable items={report.vulnerabilities} />
                  </TabsContent>

                  <TabsContent value="versions" className="">
                    <VersionsTable
                      items={report.versions}
                      baseHref={baseHref}
                    />
                  </TabsContent>

                  <TabsContent value="license" className="">
                    <LicensesTable items={report.licenses} />
                  </TabsContent>
                </div>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
