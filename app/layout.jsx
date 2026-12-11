import Script from "next/script";
import "lenis/dist/lenis.css";
import SiteFooter from "./site-footer";
import SmoothScroll from "./smooth-scroll";
import SiteHeader from "./site-header";
import "../styles.css";

export const metadata = {
  title: {
    default: "Umar Tech Dev",
    template: "%s | Umar Tech Dev",
  },
  description: "Umar Fazal's portfolio: full-stack web development, real-time systems, and AI-powered products.",
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png", sizes: "768x768" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600;700;800;900&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteHeader />
        <SmoothScroll />
        {children}
        <SiteFooter />
        <Script src="/site-interactions.js" strategy="afterInteractive" />
        <Script src="/service-scroll-state.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
