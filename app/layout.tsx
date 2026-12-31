import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alpha Aircraft Systems, APU Overhauling Expert for aircraft APU repair, maintenance, fuel systems, hydraulic, plasma spray and professional welding",
  description:
    "Alpha Aircraft Systems provides aircraft APU repair and overhauling, fuel and hydraulic systems services, plasma spray, and professional welding.",
  verification: {
    google: "n-xugwzVs-mZc6cs9m_CUGbbWqa3EWGzya9VCFqR0TM",
  },
  icons: {
    icon: "/logo.webp",
    shortcut: "/logo.webp",
    apple: "/logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-2X2N6LSQRS"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-2X2N6LSQRS');`}
        </Script>
        <Script id="zoho-salesiq-init" strategy="afterInteractive">
          {`window.$zoho = window.$zoho || {};
window.$zoho.salesiq = window.$zoho.salesiq || { ready: function () {} };`}
        </Script>
        <Script
          id="zsiqscript"
          src="https://salesiq.zohopublic.in/widget?wc=siqf867f4069cbe2e7980e0502f5be57ebae143f994ff08f9ef885e18913bd45667113b1ef7841ff72c9370586c28750dee"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}