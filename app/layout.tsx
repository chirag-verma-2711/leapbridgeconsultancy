import "./globals.css";
import Header from "./components/header";
import Footer from "./components/footer";
// import { Metadata } from "next";
// import Script from "next/script";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "font-awesome/css/font-awesome.min.css";

// import { satoshi, zodiak } from "./fonts";

export const metadata = {
  icons: {
    icon: "/leapbridge-favicon.png",
  },
  title: "LeapBridge Consulting",
  description:
    "LeapBridge Consulting helps consumer brands grow with GTM strategy, sales excellence, distribution redesign, and data-driven execution for lasting, scalable results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Favicon for browsers */}
        <link rel="icon" href="/leapbridge-favicon.png" sizes="16x16" />
        <link rel="icon" href="/leapbridge-favicon.png" sizes="32x32" />
        <link rel="icon" href="/leapbridge-favicon.png" sizes="48x48" />
        <link rel="icon" href="/leapbridge-favicon.png" sizes="64x64" />
        
        {/* Apple Touch Icon for iOS devices */}
        <link rel="apple-touch-icon" href="/leapbridge-favicon.png" />
        
        {/* Microsoft Tile Icon */}
        <meta name="msapplication-TileImage" content="/leapbridge-favicon.png" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        
        {/* Google Analytics */}
        {/* <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-645LPNKGWK"
        />

        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-645LPNKGWK');
          `}
        </Script> */}
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
