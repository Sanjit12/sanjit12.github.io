import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sanjit Majumdar — Senior Software Engineer Portfolio",
  description:
    "Personal engineering portfolio of Sanjit Majumdar, Senior Full-Stack Software Engineer specializing in .NET, Angular, TypeScript, and high-performance system architecture.",
  openGraph: {
    type: "website",
    title: "Sanjit Majumdar — Senior Software Engineer Portfolio",
    description:
      "Senior Full-Stack Software Engineer with 7+ years building resilient enterprise web applications, APIs, and scalable systems across .NET, Angular, and TypeScript.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanjit Majumdar — Senior Software Engineer Portfolio",
    description:
      "Senior Full-Stack Software Engineer specializing in .NET, Angular, TypeScript, and high-performance system architecture.",
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=IBM+Plex+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAFAFA] text-[#0F1419] dark:bg-[#090B10] dark:text-[#F3F4F6] selection:bg-[#1D4ED8]/15 selection:text-[#1D4ED8] dark:selection:bg-[#3B82F6]/25 dark:selection:text-[#93C5FD] transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
