import type { Metadata } from "next";
import { Poppins, Roboto, Inter } from "next/font/google";
import "../globals.css";
import QueryProvider from "../providers";
import localFont from "next/font/local";

import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

const FoundersGrotesk = localFont({
  src: "../assets/fonts/FoundersGrotesk.woff",
  variable: "--font-FoundersGrotesk",
});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const roboto = Roboto({ subsets: ["latin"], variable: "--font-roboto" });
const poppins = Poppins({
  variable: "--font--poppins",
  weight: ["100", "400", "700"],
});

export const metadata: Metadata = {
  title: "ProjectX",
  description: "Hospital waste monitoring system",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

    const fonts = `${roboto.variable} ${poppins.variable} ${inter.variable} ${FoundersGrotesk.variable} antialiased`;

  return (
    <html lang={locale}>
      <body
        className={fonts}
      >
        <NextIntlClientProvider>
          <QueryProvider>{children}</QueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
