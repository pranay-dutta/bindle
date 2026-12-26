import NavigateBackButton from "@/components/buttons/NavigateBackButton";
import Navbar from "@/components/navbar/Navbar";
import { Provider } from "@/components/ui/provider";
import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "swiper/css";
import "swiper/css/pagination";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bindle",
  description: "Your one-stop shop for books.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${instrumentSans.variable}`}
      suppressHydrationWarning
    >
      <body className={instrumentSans.className}>
        <Provider>
          <Navbar />
          <NavigateBackButton />
          {children}
        </Provider>
      </body>
    </html>
  );
}
