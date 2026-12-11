import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { clientMessages } from "@/lib/client-messages";

/** Hands the extra message namespaces of one section (admin, partners) to its client components. */
export async function ScopedMessages({ namespaces, children }: { namespaces: string[]; children: React.ReactNode }) {
  const [locale, messages] = await Promise.all([getLocale(), getMessages()]);
  return (
    <NextIntlClientProvider locale={locale} messages={clientMessages(messages, namespaces)}>
      {children}
    </NextIntlClientProvider>
  );
}
