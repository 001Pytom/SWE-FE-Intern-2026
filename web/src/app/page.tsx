import { QuickExamples } from "@/components/quick-examples";

function page() {
  return (
    <div className="min-h-screen bg-background-h">
      <div className="mx-auto w-full max-w-3xl px-6 py-14 font-inter-tight">
        <div className="space-y-2 text-center">
          <h1 className="text-5xl font-semibold text-foreground-h">
            Public Package Scan Report
          </h1>
          <p className="text-sm text-muted-foreground-h">
            Pick an example below or generate your own route.
          </p>
        </div>

        <div className="mt-10">
          <QuickExamples/>
        </div>
      </div>
    </div>
  );
}

export default page;
