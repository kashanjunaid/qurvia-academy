
import {
  GraduationCap,
  BookOpen,
  Award,
  Heart,
  CheckCircle2,
  ArrowRight,
  UserRound
} from "lucide-react";

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const qualifications = [
  "Quran and Tajweed Education",
  "Islamic Studies",
  "Quran Recitation and Pronunciation",
  "Personalized Student Guidance",
];

const teachingPoints = [
  {
    icon: Heart,
    title: "Personal Attention",
    description: "Every student receives individual attention according to their learning needs."
  },
  {
    icon: BookOpen,
    title: "Structured Learning",
    description: "Lessons follow a clear learning path based on the student's current level."
  },
  {
    icon: GraduationCap,
    title: "Easy Understanding",
    description: "Lessons are delivered in a simple and comfortable learning environment."
  },
];

function About() {
  return (
    <div className="website">
      <Navbar />

      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="container center">
          <span className="eyebrow light-eyebrow">ABOUT QURVIA</span>
          <h1>Learn Quran with Care, Guidance & Dedication</h1>
          <p>
            Discover our approach to making Quran education accessible
            and meaningful for students around the world.
          </p>
          <Link to="/free-trial" className="gold-button">
            Start Your Journey <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ABOUT ACADEMY */}
      <section className="section">
        <div className="container narrow center">
          <span className="eyebrow">OUR ACADEMY</span>
          <h2>Bringing Quran Education Closer to Everyone</h2>
          <p className="page-description">
            Qurvia International Quran Academy is dedicated to providing
            accessible online Quran education for students of different
            ages and learning levels.
          </p>
          <p className="page-description">
            Our goal is to help students develop confidence in Quran
            reading, improve their recitation and build a meaningful
            connection with the Holy Quran through personalized lessons.
          </p>
        </div>
      </section>

      {/* TEACHER PROFILE */}
      <section className="section profile-section">
        <div className="container profile-grid">
          <div className="profile-image">
            <UserRound size={100} strokeWidth={1} />
            <span>Teacher Photo</span>
          </div>

          <div className="profile-content">
            <span className="eyebrow">MEET YOUR TEACHER</span>
            <h2>Your Quran Learning Guide</h2>
            <h3>Teacher Name</h3>
            <p>
              Our dedicated Quran teacher is committed to helping students
              learn the Holy Quran with correct pronunciation, understanding
              and confidence.
            </p>
            <p>
              Lessons are planned according to each student's learning
              level, goals and available schedule.
            </p>
            <Link to="/free-trial" className="green-button">
              Learn with Us <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* QUALIFICATIONS */}
      <section className="section">
        <div className="container center">
          <span className="eyebrow">TEACHER PROFILE</span>
          <h2>Qualifications & Expertise</h2>
          <p className="section-intro">
            Educational background and areas of teaching expertise.
          </p>

          <div className="qualification-grid">
            {qualifications.map((item, index) => (
              <article className="qualification-card" key={index}>
                <div className="qualification-icon">
                  <Award size={27} />
                </div>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TEACHING EXPERIENCE */}
      <section className="section experience-section">
        <div className="container center">
          <span className="eyebrow light-eyebrow">OUR TEACHING APPROACH</span>
          <h2>Learning with Experience & Dedication</h2>
          <p>
            Our teaching approach focuses on individual progress,
            consistent practice and a comfortable online learning
            environment.
          </p>
        </div>
      </section>

      {/* METHODOLOGY */}
      <section className="section">
        <div className="container center">
          <span className="eyebrow">OUR METHODOLOGY</span>
          <h2>A Personalized Way to Learn Quran</h2>

          <div className="teaching-grid">
            {teachingPoints.map((item) => {
              const Icon = item.icon;
              return (
                <article className="teaching-card" key={item.title}>
                  <div className="benefit-icon">
                    <Icon size={27} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY QURVIA */}
      <section className="section benefits-section">
        <div className="container narrow center">
          <span className="eyebrow">WHY QURVIA</span>
          <h2>Helping You Grow Through Quran Learning</h2>

          <ul className="about-check-list">
            {[
              "One-to-one online Quran classes",
              "Flexible class scheduling",
              "Lessons for different learning levels",
              "Personalized learning goals",
              "Convenient learning from anywhere",
            ].map((item) => (
              <li key={item}>
                <CheckCircle2 size={20} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="section trial-section">
        <div className="container">
          <div className="trial-box center">
            <BookOpen size={43} />
            <span className="eyebrow light-eyebrow">START LEARNING TODAY</span>
            <h2>Begin Your Quran Learning Journey</h2>
            <p>
              Take the first step and experience personalized online
              Quran learning.
            </p>
            <Link to="/free-trial" className="gold-button">
              Book Your Free Trial <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;
