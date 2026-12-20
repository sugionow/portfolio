import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sugiono.my.id"),
  title: {
    default: "Sugiono | Backend Web Developer",
    template: "%s | Sugiono",
  },
  description:
    "Portfolio Sugiono, Backend Web Developer, Laravel Developer, dan Fullstack Developer dari Jakarta, Indonesia.",
  keywords: [
    "Sugiono",
    "Backend Web Developer",
    "Laravel Developer",
    "Fullstack Developer",
    "Jakarta Developer",
    "Portfolio Sugiono",
  ],
  openGraph: {
    title: "Sugiono | Backend Web Developer",
    description:
      "Backend-first portfolio for Sugiono featuring Laravel, fullstack delivery, and enterprise web systems.",
    url: "https://sugiono.my.id",
    siteName: "Sugiono Portfolio",
    locale: "id_ID",
    type: "website",
    images: ["/images/sugiono-photo.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sugiono | Backend Web Developer",
    description:
      "Backend-first portfolio for Sugiono featuring Laravel, fullstack delivery, and enterprise web systems.",
  },
};

// Runs before paint so the saved (or system) theme applies without a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}if(t==='dark')document.documentElement.classList.add('dark')}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geist.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
