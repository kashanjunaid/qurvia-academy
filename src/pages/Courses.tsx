
import { Link } from "react-router-dom";
import {
  BookOpen,
  GraduationCap,
  BookMarked,
  Languages,
  Award,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Star,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const courses = [
  {
    number: "01",
    level: "Beginners · Children & Adults",
    title: "Basic Noorani Qaida",
    description:
      "Start your Quran learning journey by learning Arabic letters, pronunciation and basic reading rules.",
    icon: BookOpen,
    topics: ["Arabic Alphabet", "Letter Recognition", "Correct Pronunciation"],
  },
  {
    number: "02",
    level: "Beginners · Children & Adults",
    title: "The Foundation Course",
    description:
      "Build a strong foundation in Quran learning with essential Arabic reading skills and guided practice.",
    icon: GraduationCap,
    topics: ["Arabic Basics", "Reading Practice", "Learning Foundations"],
  },
  {
    number: "03",
    level: "Beginner to Intermediate",
    title: "Quran Recitation (Nazra)",
    description:
      "Learn to read the Holy Quran fluently with proper pronunciation and regular guided recitation.",
    icon: BookMarked,
    topics: ["Quran Reading", "Fluency Practice", "Reading Correction"],
  },
  {
    number: "04",
    level: "All Levels",
    title: "Tajweed Course",
    description:
      "Improve your Quran recitation by learning the rules of Tajweed and applying them correctly.",
    icon: Star,
    topics: ["Tajweed Rules", "Makharij", "Correct Recitation"],
  },
  {
    number: "05",
    level: "Children & Adults",
    title: "Hifz Program (Memorization)",
    description:
      "Memorize the Holy Quran with a structured learning plan, regular revision and personal guidance.",
    icon: Award,
    topics: ["Quran Memorization", "Daily Lessons", "Revision Sessions"],
  },
  {
    number: "06",
    level: "Readers Who Want Meaning",
    title: "Quran Translation & Understanding",
    description:
      "Understand the meanings and messages of the Holy Quran through guided translation and explanation.",
    icon: Languages,
    topics: ["Quran Translation", "Word Meanings", "Understanding Verses"],
  },
];

const Courses = () => {
  return (
    <>
      <Navbar />

      <main className="courses-page">
        <section className="courses-hero">
          <div className="container">
            <span className="section-tag">OUR COURSES</span>
            <h1>Learn the Quran with <span>Confidence & Understanding</span></h1>
            <p>
              Personalized online Quran classes for children and adults,
              designed to support every stage of your learning journey.
            </p>
          </div>
        </section>

        <section className="courses-list-section">
          <div className="container">
            <div className="courses-heading">
              <span className="section-tag">EXPLORE OUR PROGRAMS</span>
              <h2>Courses Designed for Every Learner</h2>
              <p>Choose the course that matches your Quran learning goals.</p>
            </div>

            <div className="courses-grid">
              {courses.map((course) => {
                const Icon = course.icon;

                return (
                  <div className="course-card" key={course.number}>
                    <div className="course-card-top">
                      <span className="course-number">{course.number}</span>
                      <span className="course-icon">
                        <Icon size={25} />
                      </span>
                    </div>

                    <span className="course-level">{course.level}</span>

                    <h3>{course.title}</h3>

                    <p className="course-description">
                      {course.description}
                    </p>

                    <div className="course-topics">
                      {course.topics.map((topic) => (
                        <div key={topic}>
                          <CheckCircle2 size={16} />
                          <span>{topic}</span>
                        </div>
                      ))}
                    </div>

                    <div className="course-card-buttons">
                      <Link to="/free-trial" className="course-enroll-btn">
                        Enroll Now <ArrowRight size={16} />
                      </Link>

                      <button
                        type="button"
                        className="course-whatsapp-btn"
                      >
                        <MessageCircle size={16} />
                        Ask on WhatsApp
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Courses;
