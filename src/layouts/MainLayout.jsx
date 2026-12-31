
import { useCallback, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import MobileMenu from "../components/layout/MobileMenu";
import AnnouncementBar from "../components/layout/AnnouncementBar";
import Footer from "../components/layout/Footer";
import ScrollToTop from "../components/common/ScrollToTop";
import SmoothScroll from "../components/effects/SmoothScroll";

export default function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openMenu = useCallback(() => setMenuOpen(true), []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollToTop />

      <AnnouncementBar />

      <Navbar
        onMenuClick={openMenu}
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
      />

      <div className="flex min-h-[calc(100vh-104px)]">
        <aside className="hidden shrink-0 lg:block">
          <Sidebar />
        </aside>

        <main className="min-w-0 flex-1">
          <Outlet context={{ searchQuery }} />
        </main>
      </div>

      <Footer />

      <MobileMenu isOpen={menuOpen} onClose={closeMenu} />
    </div>
  );
}
