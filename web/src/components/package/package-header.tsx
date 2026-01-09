import GitHubIcon from "@mui/icons-material/GitHub";
import IconCover from "../IconCover";
type Props = {
  title: string;
  analyzedAt: string;
  sourceUrl: string;
  sha256: string;
  confidence: string;
};

// function to convert analyse at to this  24 Oct 2025, 10:00 format
function formatDate(dateString: string) {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "numeric",
  };
  return date.toLocaleString("en-US", options);
}

export function PackageHeader(props: Props) {
  return (
    <div className="font-inter-tight space-y-2">
      <div className="text-xl font-medium text-neutral-12 flex items-center gap-2">
        <IconCover>
          <GitHubIcon sx={{ fontSize: 16 }} />
        </IconCover>

        <span>{props.title}</span>
      </div>
      <div className="space-y-2">
        <div className="text-xs text-slate-500">
          Analyzed at{" "}
          <span className="text-foreground-h text-xs">
            {" "}
            {formatDate(props.analyzedAt) || props.analyzedAt}
          </span>
        </div>
        <div className="text-xs text-slate-500">
          Source{" "}
          <span className="text-foreground-h text-xs"> {props.sourceUrl}</span>
        </div>
        <div className="text-xs text-slate-500">
          SHA256{" "}
          <span className="text-foreground-h text-xs"> {props.sha256}</span>
        </div>
        <div className="text-xs text-slate-500">
          Confidence{" "}
          <span className="text-foreground-h text-xs">{props.confidence}</span>
        </div>
      </div>
    </div>
  );
}
