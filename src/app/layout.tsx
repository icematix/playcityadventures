import "./globals.css";

// The <html> element lives in app/[locale]/layout.tsx, so its lang attribute is right on the server.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
