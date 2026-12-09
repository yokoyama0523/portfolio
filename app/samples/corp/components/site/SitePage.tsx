import type { ReactNode } from "react";
import { useSmoothScroll } from "../../hooks/useSmoothScroll";
import { ContactCta } from "./ContactCta";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function SitePage({ children }: { children: ReactNode }) {
  useSmoothScroll();
  return (
    <>
      <SiteHeader />
      <main className="motion-safe:animate-fade">{children}</main>
      <ContactCta />
      <SiteFooter />
    </>
  );
}
