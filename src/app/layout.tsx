import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dark-melord.com"),
  title: "Nikita Stashulenok — Frontend Engineer (Next.js / React / TypeScript)",
  description:
    "Interactive CV & portfolio of Nikita Stashulenok (DaRK_MeLoRD) — Frontend Engineer at Resliv specializing in Next.js, React, TypeScript, Redux Toolkit (RTK), and Spec-Driven Development with OpenSpec.",
  keywords: [
    "Nikita Stashulenok",
    "DaRK_MeLoRD",
    "Frontend Engineer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Redux Toolkit",
    "RTK Query",
    "OpenSpec",
    "Resliv",
  ],
  authors: [{ name: "Nikita Stashulenok", url: "https://dark-melord.com" }],
  openGraph: {
    type: "website",
    url: "https://dark-melord.com",
    title: "Nikita Stashulenok — Frontend Engineer (Next.js / React)",
    description:
      "Frontend Engineer at Resliv · Next.js, React, TypeScript, Redux Toolkit, OpenSpec · Full-Stack Node.js & PostgreSQL background.",
    siteName: "dark-melord.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikita Stashulenok — Frontend Engineer",
    description:
      "Next.js · React · TypeScript · Redux Toolkit · OpenSpec (SDD)",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('cv-theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
