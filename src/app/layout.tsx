import type { Metadata } from "next";
import Link from "next/link";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from "@/components/ui";
import "./globals.css";

export const metadata: Metadata = {
  title: "devroast",
  description: "Paste your code. Get roasted.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-bg-base text-fg-primary">
        <header>
          <Navbar>
            <NavbarBrand>
              <span className="text-accent-green">{">"}</span>
              <Link className="text-fg-primary" href="/">
                devroast
              </Link>
            </NavbarBrand>
            <NavbarContent>
              <NavbarItem>
                <Link
                  className="text-fg-muted hover:text-fg-secondary"
                  href="/"
                >
                  leaderboard
                </Link>
              </NavbarItem>
            </NavbarContent>
          </Navbar>
        </header>
        {children}
      </body>
    </html>
  );
}
