import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import Home from "./pages/Home.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

export default function App() {
  return (
    <AnimatePresence mode="wait">
      <Router>
        {/* 🔥 This will reset scroll on every route change */}
        <ScrollToTop />




        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<Home />} />

          {/* About Us Page */}
          <Route path="/about" element={<AboutUs />} />

          {/* Services Page */}
          <Route path="/services" element={<ServicesPage />} />

          {/* Contact Page */}
          <Route path="/contact" element={<ContactUs />} />
        </Routes>


      </Router>
    </AnimatePresence>
  );
}
