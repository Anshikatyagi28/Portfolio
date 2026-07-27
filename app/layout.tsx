import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MouseGlow from "@/components/layout/MouseGlow";

export const metadata: Metadata = {
  title: "Anshika Tyagi | MERN Stack Developer & BCA Graduate",
  description:
    "BCA Graduate and aspiring MERN Stack Developer passionate about building clean, full-stack web applications with React, Node.js, Express, and MongoDB.",
  keywords: [
    "MERN stack", "react developer", "node.js", "MongoDB", "full stack developer",
    "BCA graduate", "fresher developer", "web developer", "javascript developer",
  ],
  authors: [{ name: "Anshika Tyagi" }],
  creator: "Anshika Tyagi",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Anshika Tyagi | MERN Stack Developer",
    description: "BCA Graduate and aspiring MERN Stack Developer.",
    siteName: "Anshika Tyagi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anshika Tyagi | MERN Stack Developer",
    description: "BCA Graduate and aspiring MERN Stack Developer.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="q9KVR7cXX3AExHlKSmxJR5owCbO_blXBKozsnw6H3KI" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="animated-gradient-bg min-h-screen font-sans antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        <MouseGlow />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
