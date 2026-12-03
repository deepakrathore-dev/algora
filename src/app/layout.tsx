import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Every page sets its own title and description in its own file, written out in full, so a change to one page's
// SEO text is a change to that one file.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="top">
          <div className="wrap">
            <Link href="/" className="brand">Algora Analytics</Link>
            <nav>
              <Link href="/services">Services</Link>
              <Link href="/about">About</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer>
          <div className="wrap">Algora Analytics Ltd, 12 Wharf Street, Leeds LS2 7EQ. hello@algora-demo.example</div>
        </footer>
      </body>
    </html>
  );
}
