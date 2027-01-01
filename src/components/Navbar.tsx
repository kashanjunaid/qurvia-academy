
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  ArrowRight,
  Menu,
  X,
  Mail,
  Phone,
  MessageCircle,
  ArrowUp,
} from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Courses", path: "/courses" },
  { label: "Teachers", path: "/teachers" },
  { label: "Pricing", path: "/pricing" },
  { label: "Contact", path: "/contact" },
  ];

  return (
    <>
      <div className="top-panel">
        <div className="container top-panel-inner">
          <div className="top-contact">
            <a href="mailto:your-email@example.com">
              <Mail size={15} />
              your-email@example.com
            </a>

            <a href="tel:+923XXXXXXXXX">
              <Phone size={15} />
              +92 XXX XXXXXXX
            </a>

            <a href="https://wa.me/923XXXXXXXXX">
              <MessageCircle size={15} />
              +92 XXX XXXXXXX
            </a>
          </div>

          <a
            href="https://wa.me/923XXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="top-whatsapp"
          >
            <MessageCircle size={16} />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <header className="navbar">
        <div className="container nav-inner">
          <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
            <span className="brand-icon">
              <BookOpen size={27} />
            </span>
            <span>
              <strong>Qurvia</strong>
              <small>INTERNATIONAL QURAN ACADEMY</small>
            </span>
          </Link>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <Link
              className="mobile-book"
              to="/free-trial"
              onClick={() => setMenuOpen(false)}
            >
              Book Free Trial
            </Link>
          </nav>

          <Link to="/free-trial" className="nav-button">
            Book Free Trial <ArrowRight size={16} />
          </Link>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {showTopButton && (
        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          <ArrowUp size={22} />
        </button>
      )}
    </>
  );
};

export default Navbar;
