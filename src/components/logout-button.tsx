"use client";

import { useRouter } from "@/i18n/navigation";
import { Button } from "./ui/button";

export function LogoutButton({ action, label }: { action: string; label: string }) {
  const router = useRouter();
  return (
    <Button
      variant="outline"
      onClick={async () => {
        await fetch(action, { method: "POST" });
        router.push("/");
        router.refresh();
      }}
    >
      {label}
    </Button>
  );
}
