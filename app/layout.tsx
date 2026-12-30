import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./portfolio.css";
import { siteUrl } from "./siteConfig";

const themeInitScript = `
  try {
    var t = window.localStorage.getItem("malsha-portfolio-theme");
    if (t !== "light" && t !== "dark") {
      t = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    }
    document.documentElement.dataset.theme = t;
  } catch (e) {}
`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Malsha Prabhasara | Software Developer & QA Engineer",
    template: "%s | Malsha Prabhasara",
  },
  description:
    "Portfolio of Malsha Prabhasara, a software developer and QA engineer building reliable web applications and testing digital experiences.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Malsha Prabhasara | Software Developer & QA Engineer",
    description:
      "Portfolio of Malsha Prabhasara, a software developer and QA engineer building reliable web applications and testing digital experiences.",
    url: "/",
    siteName: "Malsha Prabhasara",
    locale: "en",
    type: "website",
    images: [
      {
        url: "/profile (2).png",
        width: 500,
        height: 620,
        alt: "Portrait of Malsha Prabhasara",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Malsha Prabhasara | Software Developer & QA Engineer",
    description:
      "Portfolio of Malsha Prabhasara, a software developer and QA engineer building reliable web applications and testing digital experiences.",
    images: ["/profile (2).png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
