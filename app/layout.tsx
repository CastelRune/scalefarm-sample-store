import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Analytics } from "@/components/analytics";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Sample store", template: "%s · Sample store" },
  description: "A fictional coffee shop, used to show what ScaleFarm does.",
  robots: { index: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Analytics />
        <header>
          <Link href="/" className="brand">
            Sample store
          </Link>
          <nav>
            <Link href="/pricing">Coffee plans</Link>
            <Link href="/checkout">Checkout</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>A fictional shop: nothing is sold here.</footer>
      </body>
    </html>
  );
}
