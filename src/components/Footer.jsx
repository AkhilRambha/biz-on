import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { HashLink } from "react-router-hash-link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-800 via-gray-900 to-black text-gray-300 py-16 px-6 relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-600/20 via-transparent to-yellow-600/20 blur-3xl opacity-40" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand / About */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4"
        >
          <h1 className="text-3xl font-extrabold text-yellow-500">BizON</h1>
          <p className="text-gray-400 leading-relaxed">
            Helping you kickstart and grow your ecommerce business with ease and automation.
          </p>
          <div className="flex gap-5 mt-2">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 rounded-full bg-gray-700/40 hover:bg-indigo-500 transition-colors"
              >
                <Icon className="text-lg" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col gap-3"
        >
          <h3 className="text-xl font-semibold mb-2 text-white">Quick Links</h3>
          {[
            { label: "Our Videos", to: "/#our-videos" },
            { label: "Testimonials", to: "/#testimonials" },
            { label: "Contact", to: "/contact" },
            { label: "About Us", to: "/about" },
            { label: "Services Page", to: "/services" },
          ].map((link, i) => (
            <HashLink
              key={i}
              smooth
              to={link.to}
              className="hover:text-indigo-400 transition-colors relative group"
            >
              {link.label}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-indigo-400 transition-all group-hover:w-60" />
            </HashLink>
          ))}
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col gap-3"
        >
          <h3 className="text-xl font-semibold mb-2 text-white">Contact Us</h3>
          <p className="text-gray-400 hover:text-indigo-400 transition-colors">
            Email: support@bizon.com
          </p>
          <p className="text-gray-400 hover:text-indigo-400 transition-colors">
            Phone: +91 12345 67890
          </p>
          <p className="text-gray-400 hover:text-indigo-400 transition-colors">
            Address: 123, Ecommerce Street, India
          </p>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="flex flex-col gap-4"
        >
          <h3 className="text-xl font-semibold mb-2 text-white">Newsletter</h3>
          <p className="text-gray-400">
            Subscribe to our newsletter and get the latest ecommerce tips and updates.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl bg-gray-800 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-colors"
            >
              Subscribe
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* Divider + Copyright */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-center text-gray-500 mt-12 border-t border-gray-700 pt-4"
      >
        © {new Date().getFullYear()} <span className="text-yellow-500">BizON</span>. All rights reserved.
      </motion.div>
    </footer>
  );
}
