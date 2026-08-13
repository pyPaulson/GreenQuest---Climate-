import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-brand-cream">
      <SiteHeader />
      <main className="flex-1 bg-brand-cream">{children}</main>
      <SiteFooter />
    </div>
  );
}
