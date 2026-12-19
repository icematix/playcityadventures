import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif", margin: "4rem auto", maxWidth: "32rem", textAlign: "center" }}>
        <h1>This page is not on the route</h1>
        <p>The walk stops here.</p>
        <p>
          <Link href="/en">Back to the start</Link>
        </p>
      </body>
    </html>
  );
}
