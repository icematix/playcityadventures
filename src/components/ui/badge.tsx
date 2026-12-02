import { cn } from "@/lib/utils";

export function Badge({
  className,
  tone = "example",
  ...props
}: React.ComponentProps<"span"> & { tone?: "example" | "sea" | "ink" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em]",
        tone === "example" && "bg-stamp/10 text-stamp",
        tone === "sea" && "bg-sea/10 text-sea-deep",
        tone === "ink" && "bg-ink/5 text-ink/70",
        className,
      )}
      {...props}
    />
  );
}
