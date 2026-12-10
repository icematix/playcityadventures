"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function AdminLogin() {
  const t = useTranslations("admin");
  const router = useRouter();
  const [error, setError] = useState("");

  return (
    <form
      className="mx-auto max-w-sm space-y-4 px-4 py-16"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const response = await fetch("/api/admin/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password: form.get("password") }),
        });
        if (!response.ok) {
          setError(t("badLogin"));
          return;
        }
        router.refresh();
      }}
    >
      <h1 className="font-serif text-4xl">{t("title")}</h1>
      <p className="text-sm text-ink/70">{t("lead")}</p>
      <div className="space-y-2">
        <Label htmlFor="admin-password">{t("password")}</Label>
        <Input id="admin-password" name="password" type="password" required />
      </div>
      {error ? <p className="text-sm text-stamp">{error}</p> : null}
      <Button type="submit">{t("enter")}</Button>
    </form>
  );
}

export function ApprovePartner({ id }: { id: string }) {
  const t = useTranslations("admin");
  const [result, setResult] = useState<{ password: string; mailed: boolean } | null>(null);
  const [error, setError] = useState("");

  return (
    <div>
      <button
        className="text-sm underline decoration-brass underline-offset-4"
        onClick={async () => {
          const response = await fetch(`/api/admin/partners/${id}/approve`, { method: "POST" });
          const body = await response.json();
          if (!response.ok) {
            setError(t("badLogin"));
            return;
          }
          setResult({ password: body.password, mailed: Boolean(body.mailed) });
        }}
      >
        {t("approve")}
      </button>
      {result ? (
        <p className="mt-1 text-xs">
          {result.mailed ? t("approvedMailed") : t("approvedNoMail")} {t("approved", { password: result.password })}
        </p>
      ) : null}
      {error ? <p className="text-xs text-stamp">{error}</p> : null}
    </div>
  );
}
