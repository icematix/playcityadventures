import { ScopedMessages } from "@/components/scoped-messages";

export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  return <ScopedMessages namespaces={["partners"]}>{children}</ScopedMessages>;
}
