"use client";

import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";
import { captureUtmFromLocation } from "@/lib/utm";

export function UtmCapture() {
  const pathname = usePathname();

  useEffect(() => {
    captureUtmFromLocation();
  }, [pathname]);

  return null;
}
