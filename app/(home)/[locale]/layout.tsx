import type { Metadata } from "next";
import { Poppins, Roboto, Inter } from "next/font/google";
import "../../globals.css";
import QueryProvider from "../../../providers/QueryProvider";
import localFont from "next/font/local";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import NotificationPermission from "@/components/NotificationPermission";
import { getMessages } from "next-intl/server";
import { Toaster } from "@/components/ui/sonner";

const FoundersGrotesk = localFont({
  src: "../../assets/fonts/FoundersGrotesk.woff",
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

export default async function HomeLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  const fonts = `${roboto.variable} ${poppins.variable} ${inter.variable} ${FoundersGrotesk.variable} antialiased`;

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={fonts}>
        <NextIntlClientProvider
          key={locale}
          locale={locale}
          messages={messages}
        >
          <QueryProvider>
            <>
              {children}
              <NotificationPermission />
              <Toaster richColors position="top-center" />
              <SpeedInsights/>
            </>
          </QueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
