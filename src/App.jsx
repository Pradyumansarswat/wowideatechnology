
import "./App.css";
import "./enhancements.css";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import ScrollToTop from "./Components/ScrollToTop";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Statusbar from "./Components/Statusbar";
import About from "./Components/About";
import Services from "./Components/Services";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import AppointmentPopup from "./Components/AppointmentPopup";
import WhatsAppButton from "./Components/WhatsAppButton";
import SmoothScroll from "./Components/SmoothScroll";
import ScrollProgress from "./Components/ScrollProgress";
import PageLoader from "./Components/PageLoader";
import Seo from "./Components/Seo";

// Route-level code splitting: each page ships as its own chunk
const ServicesPage = lazy(() => import("./Pages/ServicesPage.jsx"));
const ContactPage = lazy(() => import("./Pages/ContactPage.jsx"));
const AboutUsPage = lazy(() => import("./Pages/AboutUsPage"));
const WebServicesPage = lazy(() => import("./Pages/Services/WebServicesPage.jsx"));
const DigitalServicesPage = lazy(() => import("./Pages/Services/DigitalServicesPage.jsx"));
const SocialMediaServicesPage = lazy(() => import("./Pages/Services/SocialMediaServicesPage.jsx"));
const Blog = lazy(() => import("./Pages/Blog.jsx"));
const BlogDetails = lazy(() => import("./Pages/BlogDetails.jsx"));
const NotFound = lazy(() => import("./Pages/NotFound.jsx"));

function Home() {
  return (
    <main>
      <Seo />
      <Hero />
      <Statusbar />
      <About />
      <Services />
      <Contact />
    </main>
  );
}

function AppRoutes() {
  const { pathname } = useLocation();

  return (
    <div className="page-transition" key={pathname} id="main-content" tabIndex={-1}>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/services">
            <Route index element={<ServicesPage />} />
            <Route path="web-development" element={<WebServicesPage />} />
            <Route path="digital-marketing" element={<DigitalServicesPage />} />
            <Route path="social-media-marketing" element={<SocialMediaServicesPage />} />
          </Route>

          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetails />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <SmoothScroll />
      <ScrollProgress />
      <ScrollToTop />

      <Navbar />

      <AppRoutes />

      <Footer />
      <WhatsAppButton />
      <AppointmentPopup />
    </BrowserRouter>
  );
}

export default App;
