
import { useState } from "react";
import {
  BookOpen,
  User,
  Mail,
  Phone,
  Globe,
  GraduationCap,
  Clock,
  CalendarDays,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function FreeTrial() {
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
            YOUR FIRST LESSON IS FREE
          </span>

          <h1>Book Your Free Quran Trial Class</h1>

          <p>
            Take the first step towards learning the Holy Quran.
            Fill out the form and we will get in touch with you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container trial-page-grid">

          <div className="trial-info">
            <span className="eyebrow">START YOUR JOURNEY</span>

            <h2>Experience Personalized Quran Learning</h2>

            <p>
              Book a free trial lesson to discuss your learning
              goals, understand our teaching approach and find
              a suitable class schedule.
            </p>

            <div className="trial-info-item">
              <div><CheckCircle2 size={22} /></div>
              <span>One-to-one online Quran lesson</span>
            </div>

            <div className="trial-info-item">
              <div><CheckCircle2 size={22} /></div>
              <span>Personalized learning guidance</span>
            </div>

            <div className="trial-info-item">
              <div><CheckCircle2 size={22} /></div>
              <span>Flexible class scheduling</span>
            </div>

            <div className="trial-info-item">
              <div><CheckCircle2 size={22} /></div>
              <span>No payment required for trial booking</span>
            </div>

            <div className="trial-contact-box">
              <BookOpen size={30} />
              <h3>Learn Quran With Confidence</h3>
              <p>
                Start learning from the comfort of your home,
                wherever you are in the world.
              </p>
            </div>
          </div>

          <div className="trial-form-card">
            <div className="trial-form-heading">
              <span className="eyebrow">FREE TRIAL REGISTRATION</span>
              <h2>Student Information</h2>
              <p>Please provide your details below.</p>
            </div>

            {submitted ? (
              <div className="trial-success">
                <CheckCircle2 size={55} />
                <h3>Thank You!</h3>
                <p>
                  Your form has been submitted successfully.
                  This is a frontend demo; your details have not
                  been saved yet.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="trial-submit-button"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="trial-form">

                <div className="trial-field">
                  <label>Student Full Name *</label>
                  <div className="trial-input-wrap">
                    <User size={18} />
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                <div className="trial-field">
                  <label>Email Address *</label>
                  <div className="trial-input-wrap">
                    <Mail size={18} />
                    <input
                      type="email"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="trial-field">
                  <label>WhatsApp Number *</label>
                  <div className="trial-input-wrap">
                    <Phone size={18} />
                    <input
                      type="tel"
                      placeholder="+92 300 1234567"
                      required
                    />
                  </div>
                </div>

                <div className="trial-field">
                  <label>Country *</label>
                  <div className="trial-input-wrap">
                    <Globe size={18} />
                    <select required defaultValue="">
                      <option value="" disabled>Select your country</option>
                      <option>Pakistan</option>
                      <option>United Kingdom</option>
                      <option>United States</option>
                      <option>Canada</option>
                      <option>Australia</option>
                      <option>United Arab Emirates</option>
                      <option>Saudi Arabia</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="trial-field">
                  <label>Course Interested In *</label>
                  <div className="trial-input-wrap">
                    <GraduationCap size={18} />
                    <select required defaultValue="">
                      <option value="" disabled>Select a course</option>
                      <option>Noorani Qaida</option>
                      <option>Quran Reading</option>
                      <option>Quran with Tajweed</option>
                      <option>Quran Memorization</option>
                    </select>
                  </div>
                </div>

                <div className="trial-field">
                  <label>Student Age *</label>
                  <div className="trial-input-wrap">
                    <User size={18} />
                    <input
                      type="number"
                      min="3"
                      max="100"
                      placeholder="Enter student age"
                      required
                    />
                  </div>
                </div>

                <div className="trial-field">
                  <label>Preferred Class Days</label>
                  <div className="trial-input-wrap">
                    <CalendarDays size={18} />
                    <select defaultValue="">
                      <option value="" disabled>Select preferred days</option>
                      <option>Monday - Friday</option>
                      <option>Monday - Saturday</option>
                      <option>Weekend</option>
                      <option>Flexible</option>
                    </select>
                  </div>
                </div>

                <div className="trial-field">
                  <label>Preferred Class Time *</label>
                  <div className="trial-input-wrap">
                    <Clock size={18} />
                    <select required defaultValue="">
                      <option value="" disabled>Select preferred time</option>
                      <option>Morning</option>
                      <option>Afternoon</option>
                      <option>Evening</option>
                      <option>Flexible</option>
                    </select>
                  </div>
                </div>

                <div className="trial-field full-field">
                  <label>Additional Message (Optional)</label>
                  <textarea
                    placeholder="Tell us about your learning goals..."
                    rows={4}
                  />
                </div>

                <button type="submit" className="trial-submit-button">
                  Book My Free Trial <ArrowRight size={18} />
                </button>

                <p className="trial-privacy">
                  Your information will be used only for trial class
                  communication.
                </p>

              </form>
            )}
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}

export default FreeTrial;
