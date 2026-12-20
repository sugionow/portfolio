import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sugiono.my.id"),
  title: {
    default: "Sugiono | Fullstack Developer",
    template: "%s | Sugiono",
  },
  description:
    "Portfolio Sugiono, Fullstack Developer (Laravel & React) dari Jakarta, Indonesia.",
  keywords: [
    "Sugiono",
    "Fullstack Developer",
    "Backend Web Developer",
    "Laravel Developer",
    "React Developer",
    "Jakarta Developer",
    "Portfolio Sugiono",
  ],
  openGraph: {
    title: "Sugiono | Fullstack Developer",
    description:
      "Fullstack developer portfolio: Laravel backends, React interfaces, and enterprise web systems.",
    url: "https://sugiono.my.id",
    siteName: "Sugiono Portfolio",
    locale: "id_ID",
    type: "website",
    images: ["/images/sugiono-hero.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sugiono | Fullstack Developer",
    description:
      "Fullstack developer portfolio: Laravel backends, React interfaces, and enterprise web systems.",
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
    <html lang="id" className={`${sans.variable} ${mono.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Without JavaScript, show content that would otherwise animate in */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
