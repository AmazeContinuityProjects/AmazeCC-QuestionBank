import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Moderation — Amaze QBank",
  robots: { index: false, follow: false }
};

// TODO: require an admin login here before connecting real moderation data.
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader variant="admin" />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
