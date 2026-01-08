import { Button } from "@/components/ui/button";
import { GithubIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function TopBar() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col gap-1.5 ">
        <p className="font-inter-tight text-sm text-slate-400">POWERED BY</p>
        <div className="flex items-center gap-2 ">
          <Image src="/logo.svg" alt="SafeDep logo" width={32} height={32} />
          <span className="font-medium font-mona-sans text-3xl text-neutral-900 ">
            SafeDep
          </span>
        </div>
      </div>

      <Button
        className="h-9 bg-primary-h text-white rounded-md font-inter-tight text-sm font-medium"
        variant="outline"
      >
        <GithubIcon size={16} />
        <Link
          href="https://github.com/safedepio/safedep"
          target="_blank"
          rel="noreferrer"
        >
          Install GitHub App
        </Link>
      </Button>
    </div>
  );
}
