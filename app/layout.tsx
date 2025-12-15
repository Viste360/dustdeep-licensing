import "./globals.css";
import type { Metadata } from "next";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Dustdeep Vault — Music licensing that just works",
  description: "Curated, loop-ready instrumentals. One-click licenses. Instant downloads.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <footer className="border-t border-zinc-900/80">
          <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-zinc-500">
            <p>© {new Date().getFullYear()} Dustdeep Vault. All rights reserved.</p>
            <p className="mt-2">
              Built for speed: instant licensing, clear terms, no clutter.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
