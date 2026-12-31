
import { lazy, Suspense } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import MainLayout from "../layouts/MainLayout";
import MinimalLayout from "../layouts/MinimalLayout";
import Preloader from "../components/common/Preloader";
import PageTransition from "../components/effects/PageTransition";

const Home = lazy(() => import("../pages/Home"));
const Shop = lazy(() => import("../pages/Shop"));
const ProductDetails = lazy(() => import("../pages/ProductDetails"));
const Collections = lazy(() => import("../pages/Collections"));
const About = lazy(() => import("../pages/About"));
const Projects = lazy(() => import("../pages/Projects"));
const Contact = lazy(() => import("../pages/Contact"));
const Journal = lazy(() => import("../pages/Journal"));
const ArticleDetails = lazy(() => import("../pages/ArticleDetails"));
const Tools = lazy(() => import("../pages/Tools"));
const FAQ = lazy(() => import("../pages/FAQ"));
const Settings = lazy(() => import("../pages/Settings"));
const NotFound = lazy(() => import("../pages/NotFound"));

const PrivacyPolicy = lazy(() =>
  import("../pages/Legal/PrivacyPolicy")
);
const Terms = lazy(() => import("../pages/Legal/Terms"));
const Licensing = lazy(() =>
  import("../pages/Legal/Licensing")
);

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<MainLayout />}>
          <Route
            index
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />

          <Route
            path="shop"
            element={
              <PageTransition>
                <Shop />
              </PageTransition>
            }
          />

          <Route
            path="shop/:slug"
            element={
              <PageTransition>
                <ProductDetails />
              </PageTransition>
            }
          />

          <Route
            path="collections"
            element={
              <PageTransition>
                <Collections />
              </PageTransition>
            }
          />

          <Route
            path="about"
            element={
              <PageTransition>
                <About />
              </PageTransition>
            }
          />

          <Route
            path="projects"
            element={
              <PageTransition>
                <Projects />
              </PageTransition>
            }
          />

          <Route
            path="contact"
            element={
              <PageTransition>
                <Contact />
              </PageTransition>
            }
          />

          <Route
            path="journal"
            element={
              <PageTransition>
                <Journal />
              </PageTransition>
            }
          />

          <Route
            path="journal/:slug"
            element={
              <PageTransition>
                <ArticleDetails />
              </PageTransition>
            }
          />

          <Route
            path="tools"
            element={
              <PageTransition>
                <Tools />
              </PageTransition>
            }
          />

          <Route
            path="faq"
            element={
              <PageTransition>
                <FAQ />
              </PageTransition>
            }
          />

          <Route
            path="settings"
            element={
              <PageTransition>
                <Settings />
              </PageTransition>
            }
          />
        </Route>

        <Route element={<MinimalLayout />}>
          <Route
            path="privacy"
            element={
              <PageTransition>
                <PrivacyPolicy />
              </PageTransition>
            }
          />

          <Route
            path="terms"
            element={
              <PageTransition>
                <Terms />
              </PageTransition>
            }
          />

          <Route
            path="licensing"
            element={
              <PageTransition>
                <Licensing />
              </PageTransition>
            }
          />
        </Route>

        <Route
          path="404"
          element={
            <PageTransition>
              <NotFound />
            </PageTransition>
          }
        />

        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<Preloader />}>
      <AnimatedRoutes />
    </Suspense>
  );
}
