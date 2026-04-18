import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { I18nProvider } from "@/i18n/I18nProvider";
import { FormProvider } from "@/store/FormContext";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Social Support Application",
  description:
    "Apply for financial social support with an AI-assisted multi-step form. Supports English and Arabic.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // I18n flips lang/dir after hydration; without this React warns on mismatch.
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <I18nProvider>
          <FormProvider>{children}</FormProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
