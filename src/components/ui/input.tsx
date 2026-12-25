import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "flex h-12 w-full rounded-xl border border-line bg-white px-4 text-base text-ink outline-none transition placeholder:text-ink/65 focus-visible:border-sea/40 focus-visible:ring-4 focus-visible:ring-sea/10",
        className,
      )}
      {...props}
    />
  );
}
