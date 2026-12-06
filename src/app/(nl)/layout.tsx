import type { Metadata } from "next";
import { getCopy } from "@/content/copy";
import { Providers } from "@/components/Providers";
import { CookieBanner } from "@/components/CookieBanner";
import { ContactTracking } from "@/components/ContactTracking";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/schibsted-grotesk";
import "../globals.css";
import "@/styles/tokens.css";
import "@/styles/website.css";
import "@/styles/founder.css";
import "@/styles/logo-motion.css";
import "@/styles/services-motion.css";

const { seo } = getCopy("nl");

export const metadata: Metadata = {
  metadataBase: new URL("https://tibbe.ai"),
  title: seo.home.title,
  description: seo.home.description,
  icons: { icon: "/tibbe-loop.svg" },
  openGraph: { siteName: "Tibbe", locale: "nl_NL", type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl">
      <body className="min-h-screen antialiased">
        <Providers>{children}</Providers>
        <CookieBanner />
        <ContactTracking />
      </body>
    </html>
  );
}
