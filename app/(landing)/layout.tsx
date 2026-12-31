import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader variant="landing" />
      <main>{children}</main>
    </>
  );
}
