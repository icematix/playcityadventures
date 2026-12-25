"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import type { KitImage as KitImageComponent } from "@/components/kit-image";

const KitImageInner = dynamic(() => import("@/components/kit-image").then((mod) => mod.KitImage), {
  ssr: false,
  loading: () => <div className="flex h-64 items-center justify-center bg-foam" aria-hidden />,
});

/** Browser-only kit renderer. satori and the OG fonts stay out of the Worker. */
export function KitImage(props: ComponentProps<typeof KitImageComponent>) {
  return <KitImageInner {...props} />;
}
