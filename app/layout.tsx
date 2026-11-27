import type { Metadata } from "next";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "@fontsource/poppins/latin-800.css";
import "./globals.css";

const title = "Bangla Boxing Stadium | Live Muay Thai in Patong, Phuket";
const description = "Watch live Muay Thai in the heart of Patong. Explore fight nights and compare Stadium and Ringside tickets at Bangla Boxing Stadium.";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl) }),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_GB" },
  robots: { index: false, follow: false },
  icons: { icon: "/media/logo.webp" },
  other: { "page-type": "place", "site-kind": "other", "page-kind": "place" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-type="place"><body>{children}</body></html>;
}
