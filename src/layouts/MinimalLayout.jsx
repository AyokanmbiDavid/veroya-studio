
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Footer from "../components/layout/Footer";
import ScrollToTop from "../components/common/ScrollToTop";

export default function MinimalLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollToTop />

      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="page-container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/10 font-display text-xl font-semibold text-gold">
              V.
            </span>
            <span className="text-xs font-bold tracking-wider">
              VEYORA STUDIO
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted transition-colors hover:text-gold"
          >
            <ArrowLeft size={15} />
            Back to workspace
          </Link>
        </div>
      </header>

      <main className="min-h-[65vh]">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
