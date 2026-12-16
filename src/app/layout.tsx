import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dendi Ananda Putra — Junior Web Developer",
  description:
    "Portofolio resmi Dendi Ananda Putra, Junior Web Developer dengan keahlian Next.js, Tailwind CSS, dan TypeScript.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-brand-bg font-sans text-brand-text antialiased selection:bg-orange-100 selection:text-brand-accent">
        {children}
      </body>
    </html>
  );
}
