
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        <div>
          <h3 className="footer-brand">Qurvia</h3>
          <small>INTERNATIONAL QURAN ACADEMY</small>
          <p>
            Making Quran education accessible to students around
            the world through personalized online learning.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h4>Our Courses</h4>
          <Link to="/courses">Noorani Qaida</Link>
          <Link to="/courses">Quran Reading</Link>
          <Link to="/courses">Quran with Tajweed</Link>
          <Link to="/courses">Quran Memorization</Link>
        </div>

        <div>
          <h4>Start Learning</h4>
          <p>
            Take the first step towards your Quran learning journey.
          </p>
          <Link to="/free-trial" className="footer-button">
            Free Trial <ArrowRight size={16} />
          </Link>
        </div>

      </div>

      <div className="copyright">
        © {new Date().getFullYear()} Qurvia International Quran Academy.
        All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
