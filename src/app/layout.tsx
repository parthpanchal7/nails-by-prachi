import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Nails by Prachi | Premium Nail Art & Styling Studio",
  description: "Experience premium, customized luxury nail art, gel extensions, and acrylic overlays at Nails by Prachi. Book your private appointment today.",
  keywords: ["nail art", "nails by prachi", "gel nails", "acrylic overlays", "nail salon Ahmedabad", "nail extension", "nail artist Ahmedabad"],
  authors: [{ name: "Prachi" }],
  openGraph: {
    title: "Nails by Prachi | Premium Nail Art Studio",
    description: "Experience premium, customized luxury nail art, gel extensions, and acrylic overlays at Nails by Prachi.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Navbar />
        <main style={{ flex: 1 }} className="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
