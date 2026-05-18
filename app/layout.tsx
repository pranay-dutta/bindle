import { Provider } from "@/components/ui/provider";
import type { Metadata } from "next";
import { Alegreya } from "next/font/google";
import "swiper/css";
import "swiper/css/pagination";
import "./globals.css";

const alegreya = Alegreya({
  variable: "--font-alegreya",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bindle",
  description: "Your personal book library",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${alegreya.variable} `}
      suppressHydrationWarning
    >
      <body className={alegreya.className}>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
