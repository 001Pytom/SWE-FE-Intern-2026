"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";

type Example = {
  label: string;
  ecosystem: string;
  name: string;
  version: string;
};

const EXAMPLES: Example[] = [
  { label: "npm: express@4.10.5", ecosystem: "npm", name: "express", version: "4.10.5" },
  { label: "npm: nextjs@15.5.4", ecosystem: "npm", name: "nextjs", version: "15.5.4" },
  { label: "pypi: requests@2.31.0", ecosystem: "pypi", name: "requests", version: "2.31.0" },
  { label: "maven: org.springframework:spring-core@5.3.30", ecosystem: "maven", name: "org.springframework:spring-core", version: "5.3.30" },
];

function buildHref(ecosystem: string, name: string, version: string) {
  return `/p/${encodeURIComponent(ecosystem)}/${encodeURIComponent(name)}/${encodeURIComponent(version)}`;
}

export function QuickExamples() {
  const [ecosystem, setEcosystem] = useState("npm");
  const [name, setName] = useState("express");
  const [version, setVersion] = useState("4.10.5");

  const href = useMemo(() => buildHref(ecosystem, name, version), [ecosystem, name, version]);

  return (
    <div className="space-y-6">
      <Card className="rounded-[6px] border border-border-h bg-white p-5">
        <div className="text-sm font-medium text-foreground-h">Quick examples</div>
        <div className="mt-4 space-y-2">
          {EXAMPLES.map((ex) => {
            const link = buildHref(ex.ecosystem, ex.name, ex.version);
            return (
              <Link
                key={ex.label}
                href={link}
                className="block rounded-md border border-border-h bg-slate-50 px-4 py-3 text-sm text-foreground-h hover:bg-slate-100"
              >
                <div className="font-medium">{ex.label}</div>
                <div className="mt-1 text-xs text-muted-foreground-h">{link}</div>
              </Link>
            );
          })}
        </div>

     
      </Card>

      <Card className="rounded-[6px] border border-border-h bg-white p-5">
        <div className="text-sm font-medium text-foreground-h">Try your own</div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground-h">Ecosystem</label>
            <input
              className="h-10 w-full rounded-md border border-border-h bg-white px-3 text-sm text-foreground-h outline-none focus:ring-2 focus:ring-slate-200"
              value={ecosystem}
              onChange={(e) => setEcosystem(e.target.value)}
              placeholder="npm | pypi | maven"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-muted-foreground-h">Name</label>
            <input
              className="h-10 w-full rounded-md border border-border-h bg-white px-3 text-sm text-foreground-h outline-none focus:ring-2 focus:ring-slate-200"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="express / requests / org.springframework:spring-core"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-muted-foreground-h">Version</label>
            <input
              className="h-10 w-full rounded-md border border-border-h bg-white px-3 text-sm text-foreground-h outline-none focus:ring-2 focus:ring-slate-200"
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              placeholder="4.10.5"
            />
          </div>
        </div>

        <div className="mt-4">
          <Link
            href={href}
            className="inline-flex items-center justify-center rounded-md border border-border-h bg-slate-50 px-4 py-2 text-sm font-medium text-foreground-h hover:bg-slate-100"
          >
            Open report → <span className="ml-2 font-mono text-xs">{href}</span>
          </Link>
        </div>
      </Card>
    </div>
  );
}