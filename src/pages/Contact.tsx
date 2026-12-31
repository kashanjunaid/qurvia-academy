
import {
  Mail,
  Phone,
  MessageCircle,
  Globe,
  Send,
  BookOpen,
  Clock,
  CheckCircle2,
} from "lucide-react";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="website">
      <Navbar />

      <section className="page-hero">
        <div className="container center">
          <span className="eyebrow light-eyebrow">
            GET IN TOUCH
          </span>

          <h1>We Would Love to Hear From You</h1>

          <p>
            Have questions about our Quran courses or online classes?
            Send us a message and we will be happy to assist you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-page-grid">

          {/* CONTACT INFORMATION */}

          <div className="contact-information">
            <span className="eyebrow">CONTACT QURVIA</span>

            <h2>Let's Start a Conversation</h2>

            <p className="contact-description">
              Whether you want to learn more about our courses,
              discuss class schedules or book a free trial,
              feel free to contact us.
            </p>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Mail size={23} />
              </div>
              <div>
                <h4>Email Us</h4>
                <p>your-email@example.com</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Phone size={23} />
              </div>
              <div>
                <h4>WhatsApp</h4>
                <p>+92 XXX XXXXXXX</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Globe size={23} />
              </div>
              <div>
                <h4>Online Learning</h4>
                <p>Students Welcome Worldwide</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Clock size={23} />
              </div>
              <div>
                <h4>Class Availability</h4>
                <p>Flexible Scheduling</p>
              </div>
            </div>

            <div className="contact-message-box">
              <BookOpen size={35} />
              <h3>Your Quran Learning Journey Starts Here</h3>
              <p>
                Contact us today and take the first step
                towards learning the Holy Quran.
              </p>
            </div>
          </div>

          {/* CONTACT FORM */}

          <div className="contact-form-card">
            <div className="contact-form-heading">
              <span className="eyebrow">SEND US A MESSAGE</span>
              <h2>How Can We Help You?</h2>
              <p>Fill in the form and share your inquiry with us.</p>
            </div>

            {submitted ? (
              <div className="contact-success">
                <CheckCircle2 size={55} />
                <h3>Thank You!</h3>
                <p>
                  Your message has been submitted successfully.
                  This is a frontend demo; your message has not
                  been saved yet.
                </p>

                <button
                  type="button"
                  className="contact-submit-button"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>

                <div className="contact-field">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label>WhatsApp Number</label>
                  <input
                    type="tel"
                    placeholder="+92 300 1234567"
                  />
                </div>

                <div className="contact-field">
                  <label>Subject *</label>
                  <select required defaultValue="">
                    <option value="" disabled>
                      Select your subject
                    </option>
                    <option>Course Information</option>
                    <option>Pricing Inquiry</option>
                    <option>Free Trial Booking</option>
                    <option>Class Schedule</option>
                    <option>Other Inquiry</option>
                  </select>
                </div>

                <div className="contact-field full-contact-field">
                  <label>Your Message *</label>
                  <textarea
                    rows={5}
                    placeholder="Write your message here..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="contact-submit-button"
                >
                  Send Message <Send size={18} />
                </button>

                <p className="contact-form-note">
                  <MessageCircle size={15} />
                  We look forward to hearing from you.
                </p>

              </form>
            )}
          </div>

        </div>
      </section>

      <section className="section experience-section">
        <div className="container center">
          <span className="eyebrow light-eyebrow">
            LEARN FROM ANYWHERE
          </span>

          <h2>Quran Education Without Boundaries</h2>

          <p>
            Our online learning approach makes Quran education
            accessible to students around the world.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Contact;
