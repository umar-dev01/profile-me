import Script from "next/script";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import "../styles.css";

export const metadata = {
  title: "Full-Stack Developer — Portfolio",
  description: "Full-stack web developer building production-oriented applications.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <Script src="/site-interactions.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
