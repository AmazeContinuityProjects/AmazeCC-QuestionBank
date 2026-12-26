import type { Metadata } from "next";
import "./globals.css";

import Background  from "@/components/Background";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Amaze QBank — VIT Chennai",
  description:
    "A student-led question paper library for VIT Chennai theory courses."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Background />
        <ThemeProvider>
          <SiteHeader />

          <main>{children}</main>

          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}