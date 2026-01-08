import { GithubIcon } from "lucide-react";

type Props = {
  title: string;
  analyzedAt: string;
  sourceUrl: string;
  sha256: string;
  confidence: string;
};

export function PackageHeader(props: Props) {
  return (
    <div className="font-inter-tight space-y-2">
      <div className="text-xl font-medium text-neutral-12 flex items-center gap-2">
        <GithubIcon size={16} /> <span>{props.title}</span>
      </div>
      <div className="space-y-2">
        <div className="text-xs text-slate-500">
          Analyzed at {props.analyzedAt}
        </div>
        <div className="text-xs text-slate-500">Source {props.sourceUrl}</div>
        <div className="text-xs text-slate-500">SHA256 {props.sha256}</div>
        <div className="text-xs text-slate-500">
          Confidence {props.confidence}
        </div>
      </div>
    </div>
  );
}
