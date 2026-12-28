import "./globals.css";
import { SITE_URL } from "../lib/seo";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Metin Barut | Technology, Product & AI", template: "%s | Metin Barut" },
  description: "Technology and product leadership across edge-cloud systems, distributed architecture and hybrid AI.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Metin Barut",
    title: "Metin Barut | Technology, Product & AI",
    description: "Systems, ideas and field notes from the edge of technology.",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
