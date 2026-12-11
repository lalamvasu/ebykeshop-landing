import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EbykeShop Bangalore | Book a Free Electric Bicycle Test Ride",
  description:
    "Explore EMotorad T-Rex Air, Legend 07, Ranger, Viper & Hero Lectro Y3, Y3+, Y5, Y5+ in Bangalore. Free accessories, free assembly & same-day delivery. Book your free test ride today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-[#161e27] text-slate-100 selection:bg-[#77b32f] selection:text-white">
        {children}
      </body>
    </html>
  );
}
