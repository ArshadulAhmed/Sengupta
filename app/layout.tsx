import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/fraunces";
import "./globals.css";
import { canonicalUrl, publicSite } from "../data/site";

const title = "Dr. Soumik Sengupta | Psychiatrist & Medical Educator in Assam";
const description = "Explore Dr. Soumik Sengupta’s professional background, academic journey, psychiatry research and hospital affiliations in Assam.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Dr. Soumik Sengupta",
  metadataBase: canonicalUrl ? new URL(canonicalUrl) : undefined,
  alternates: canonicalUrl ? { canonical: "/" } : undefined,
  robots: { index: publicSite, follow: publicSite },
  openGraph: {
    title, description, type: "profile", locale: "en_IN",
    ...(canonicalUrl ? { url: canonicalUrl, images: [{ url: "/assam-landscape.webp", alt: "Illustrative serene river and hills" }] } : {}),
  },
  twitter: { card: "summary", title, description },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
