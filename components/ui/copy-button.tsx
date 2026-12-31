import { cn } from "@/lib/utils";

interface CopyButtonProps {
  value: string;
  label: string;
  className?: string;
}

/** Copies text to the clipboard; the script in lib/site-script.ts does it. */
export function CopyButton({ value, label, className }: CopyButtonProps) {
  return (
    <button type="button" data-copy={value} className={cn("btn btn-line btn-s copy", className)}>
      <span className="copy-idle">{label}</span>
      <span className="copy-done">Copied</span>
    </button>
  );
}
