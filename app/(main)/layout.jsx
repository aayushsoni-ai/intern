import SiteFooter from "@/components/SiteFooter.jsx";
import SiteHeader from "@/components/SiteHeader.jsx";

export default function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
