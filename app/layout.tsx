import type { Metadata } from "next";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AdvertisingProvider } from "@/components/Advertising";
import NewspaperChrome from "@/components/NewspaperChrome";
import { robotsPolicy } from "@/lib/seo";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: siteName,
  title: { default: siteName, template: "%s | " + siteName },
  description: siteDescription,
  robots: robotsPolicy,
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-BJ">
      <body>
        <ThemeProvider>
          <AdvertisingProvider><NewspaperChrome description={siteDescription}>{children}</NewspaperChrome></AdvertisingProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
