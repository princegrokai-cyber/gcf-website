import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Good Collom Foundation | Safe Homes. Stronger Families. Brighter Futures.",
  description:
    "Good Collom Foundation (GCF) is a nonprofit committed to creating safe, affordable homes for multigenerational families in Chicago's 27th and 28th Wards.",
  keywords: "affordable housing, Chicago, nonprofit, multigenerational families, community",
  openGraph: {
    title: "Good Collom Foundation",
    description: "Safe Homes. Stronger Families. Brighter Futures.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
