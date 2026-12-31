
import {
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Star,
  Crown,
  Clock,
} from "lucide-react";

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const plans = [
  {
    icon: BookOpen,
    name: "Basic Plan",
    subtitle: "A simple start to Quran learning",
    price: "PKR 5,000",
    frequency: "per month",
    classes: "2 Classes Per Week",
    duration: "30 Minutes Per Class",
    features: [
      "One-to-one online classes",
      "8 classes per month",
      "Personal learning guidance",
      "Flexible class scheduling",
      "Monthly progress updates",
    ],
  },
  {
    icon: Star,
    name: "Standard Plan",
    subtitle: "Our recommended learning plan",
    price: "PKR 7,500",
    frequency: "per month",
    classes: "3 Classes Per Week",
    duration: "30 Minutes Per Class",
    popular: true,
    features: [
      "One-to-one online classes",
      "12 classes per month",
      "Personalized learning plan",
      "Flexible class scheduling",
      "Regular progress updates",
      "Revision and practice support",
    ],
  },
  {
    icon: Crown,
    name: "Premium Plan",
    subtitle: "For consistent and focused learning",
    price: "PKR 10,000",
    frequency: "per month",
    classes: "5 Classes Per Week",
    duration: "30 Minutes Per Class",
    features: [
      "One-to-one online classes",
      "20 classes per month",
      "Personalized learning plan",
      "Priority scheduling",
      "Regular progress monitoring",
      "Revision and practice support",
    ],
  },
];

function Pricing() {
  return (
    <div className="website">
      <Navbar />

      <section className="page-hero">
        <div className="container center">
          <span className="eyebrow light-eyebrow">
            SIMPLE & FLEXIBLE PRICING
          </span>

          <h1>Choose a Plan That Fits Your Journey</h1>

          <p>
            Flexible monthly Quran learning plans designed to
            support your goals, schedule and learning pace.
          </p>

          <Link to="/free-trial" className="gold-button">
            Try a Free Lesson <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container center">
          <span className="eyebrow">OUR MONTHLY PLANS</span>

          <h2>Invest in Your Quran Learning Journey</h2>

          <p className="section-intro">
            Select a learning schedule that works best for you.
            Every plan includes personalized one-to-one online lessons.
          </p>

          <div className="pricing-grid">
            {plans.map((plan) => {
              const Icon = plan.icon;

              return (
                <article
                  className={
                    plan.popular
                      ? "pricing-card popular-plan"
                      : "pricing-card"
                  }
                  key={plan.name}
                >
                  {plan.popular && (
                    <div className="popular-label">
                      MOST POPULAR
                    </div>
                  )}

                  <div className="pricing-icon">
                    <Icon size={29} />
                  </div>

                  <h3>{plan.name}</h3>

                  <p className="pricing-subtitle">
                    {plan.subtitle}
                  </p>

                  <div className="price">
                    <strong>{plan.price}</strong>
                    <span>{plan.frequency}</span>
                  </div>

                  <div className="plan-details">
                    <div>
                      <BookOpen size={18} />
                      {plan.classes}
                    </div>

                    <div>
                      <Clock size={18} />
                      {plan.duration}
                    </div>
                  </div>

                  <div className="pricing-divider" />

                  <h4>What's Included</h4>

                  <ul className="pricing-features">
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={18} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/free-trial"
                    className={
                      plan.popular
                        ? "pricing-button featured-button"
                        : "pricing-button"
                    }
                  >
                    Choose Plan <ArrowRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section experience-section">
        <div className="container center">
          <span className="eyebrow light-eyebrow">
            NEED HELP?
          </span>

          <h2>Not Sure Which Plan Is Right for You?</h2>

          <p>
            Start with a free trial lesson. We can discuss your
            learning goals and find a suitable schedule together.
          </p>

          <Link to="/free-trial" className="gold-button">
            Book Free Trial <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Pricing;
