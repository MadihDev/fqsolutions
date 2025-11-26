import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mivon - Digital Agency Portfolio",
  description: "We empower leading brands to produce more content, faster & smarter.",
  keywords: "digital agency, creative agency, portfolio, web design, branding",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="shortcut icon" href="/assets/imgs/favicon.ico" />
        <link rel="apple-touch-icon" href="/assets/imgs/apple-touch-icon.png" />
        <link href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300..800&display=swap" rel="stylesheet" />
        
        {/* Plugins CSS */}
        <link rel="stylesheet" href="/assets/css/plugins.css" />
        
        {/* Core Style CSS */}
        <link rel="stylesheet" href="/assets/css/style.css" />
      </head>
      <body className="digital-agency">
        {/* Cursor */}
        <div className="cursor"></div>
        <div className="blur-div"></div>

        {/* Progress Scroll Button */}
        <div className="progress-wrap cursor-pointer">
          <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
            <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
          </svg>
        </div>

        {children}

        {/* Scripts */}
        <Script src="/assets/js/jquery-3.6.0.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/jquery-migrate-3.4.0.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/plugins.js" strategy="lazyOnload" />
        <Script src="/assets/js/imagesloaded.pkgd.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/gsap.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/ScrollSmoother.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/ScrollTrigger.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/smoother-script.js" strategy="lazyOnload" />
        <Script src="/assets/js/springer.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/scripts.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
