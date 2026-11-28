import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "URJA",
    template: "%s | URJA",
  },
  description: "URJA 2027 cross-platform sports experience",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <header className="site-header">
          <Link className="brand" href="/" aria-label="URJA home">
            URJA <small>2027</small>
          </Link>
          <nav className="era-nav" aria-label="URJA eras">
            <Link href="/aadi">AADI</Link>
            <Link href="/virasat">VIRASAT</Link>
            <Link href="/udaan">UDAAN</Link>
            <Link href="/vijay">VIJAY</Link>
          </nav>
        </header>
        <main id="main-content">{children}</main>
        <footer className="site-footer">
          <span>URJA 2027 · The evolution of Indian sports</span>
          <Link href="/">Back to the beginning ↑</Link>
        </footer>
      </body>
    </html>
  );
}
