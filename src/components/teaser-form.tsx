"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { TeaserLandingCopy, TeaserLang } from "@/lib/teaser";
import { hasMarketingConsent, readBrowserConsent } from "@/lib/cookie-consent";
import { trackGa4GenerateLead } from "@/lib/ga4";
import { leadEventId, trackMetaEvent } from "@/lib/meta-pixel";
import { readStoredUtm } from "@/lib/utm";
import { useGa4MeasurementId } from "./google-analytics";
import { useMetaPixelId } from "./meta-pixel";

export function TeaserForm({ lang, copy, downloadPath }: { lang: TeaserLang; copy: TeaserLandingCopy; downloadPath: string }) {
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [pdfHref, setPdfHref] = useState(downloadPath);
  const pixelId = useMetaPixelId();
  const ga4Id = useGa4MeasurementId();

  if (done) {
    return (
      <div className="rounded-[1.75rem] border border-line bg-white/80 p-6 shadow-[var(--shadow-card)] sm:p-8">
        <h2 className="font-serif text-3xl font-semibold tracking-tight text-sea-night">{copy.thanksTitle}</h2>
        <p className="mt-3 leading-7 text-ink/75">{copy.thanksLead}</p>
        <a
          href={pdfHref}
          download
          className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-sea px-6 text-base font-semibold text-paper transition hover:bg-sea-deep"
        >
          <Download className="h-4 w-4" aria-hidden />
          {copy.download}
        </a>
      </div>
    );
  }

  return (
    <form
      className="relative rounded-[1.75rem] border border-line bg-white/80 p-6 shadow-[var(--shadow-card)] sm:p-8"
      onSubmit={async (event) => {
        event.preventDefault();
        setPending(true);
        setError("");
        const form = new FormData(event.currentTarget);
        const eventId = leadEventId();
        const response = await fetch("/api/teaser/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: String(form.get("email") ?? ""),
            lang,
            website: String(form.get("website") ?? ""),
            marketingConsent: hasMarketingConsent(readBrowserConsent()),
            eventId,
            utm: readStoredUtm(),
          }),
        });
        setPending(false);
        if (!response.ok) {
          setError(response.status === 429 ? copy.rateError : copy.error);
          return;
        }
        const data = (await response.json().catch(() => null)) as {
          downloadPath?: string;
          pdfUrl?: string;
          eventId?: string;
        } | null;
        if (data?.downloadPath) setPdfHref(data.downloadPath);
        else if (data?.pdfUrl) setPdfHref(data.pdfUrl);
        if (data?.eventId) {
          trackMetaEvent(
            pixelId,
            "Lead",
            {
              content_name: "Bruges 3-Stop Free Teaser",
              content_category: "free-teaser",
            },
            data.eventId,
          );
        }
        trackGa4GenerateLead(ga4Id, { leadSource: "bruges-free-teaser" });
        setDone(true);
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="teaser-email">{copy.emailLabel}</Label>
        <Input id="teaser-email" name="email" type="email" autoComplete="email" required maxLength={200} />
      </div>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="teaser-website">Website</label>
        <input id="teaser-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {error ? <p className="mt-3 text-sm text-stamp">{error}</p> : null}
      <Button type="submit" size="lg" className="mt-5 w-full rounded-full sm:w-auto" disabled={pending}>
        {pending ? copy.sending : copy.cta}
      </Button>
      <p className="mt-4 text-sm leading-6 text-ink/65">{copy.gdpr}</p>
    </form>
  );
}
