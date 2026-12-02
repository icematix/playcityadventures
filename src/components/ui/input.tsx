import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "flex h-11 w-full rounded-xl border border-line bg-foam px-3 text-sm text-ink outline-none placeholder:text-ink/40 focus-visible:ring-2 focus-visible:ring-sea",
        className,
      )}
      {...props}
    />
  );
}
