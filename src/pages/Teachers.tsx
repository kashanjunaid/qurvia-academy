
import {
  GraduationCap,
  BookOpen,
  Award,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const teachers = [
  {
    name: "Ustadha Ayesha",
    role: "Quran & Tajweed Teacher",
    qualification: "Quran Recitation & Tajweed",
    experience: "Demo Profile",
    description:
      "Specializing in Quran recitation, Tajweed rules and beginner-level Quran education for children and adults.",
    subjects: ["Noorani Qaida", "Quran Reading", "Tajweed"],
  },
  {
    name: "Ustadh Muhammad",
    role: "Quran & Hifz Teacher",
    qualification: "Quran Memorization",
    experience: "Demo Profile",
    description:
      "Focused on Quran memorization, revision and helping students improve their recitation with confidence.",
    subjects: ["Hifz Program", "Quran Reading", "Revision"],
  },
  {
    name: "Ustadha Fatima",
    role: "Quran & Islamic Studies Teacher",
    qualification: "Quran Learning & Understanding",
    experience: "Demo Profile",
    description:
      "Helping children and adults develop Quran reading skills and a better understanding of the Holy Quran.",
    subjects: ["Quran Reading", "Translation", "Islamic Studies"],
  },
];

const Teachers = () => {
  return (
    <div className="website">
      <Navbar />

      <section className="teachers-hero">
        <span>OUR TEACHING TEAM</span>
        <h1>Meet Our Quran Teachers</h1>
        <p>
          Dedicated teachers helping students build a strong
          connection with the Holy Quran through personalized
          online learning.
        </p>
      </section>

      <section className="section teachers-page-section">
        <div className="container">
          <div className="teachers-page-intro">
            <span className="eyebrow">MEET YOUR GUIDES</span>
            <h2>Learn with Care and Guidance</h2>
            <p>
              Our teaching team focuses on individual attention,
              supportive learning and helping every student
              progress at their own pace.
            </p>
          </div>

          <div className="teachers-page-grid">
            {teachers.map((teacher, index) => (
              <div className="teacher-profile-card" key={teacher.name}>
                <div className="teacher-profile-icon">
                  <GraduationCap size={55} strokeWidth={1.4} />
                </div>

                <span className="teacher-profile-number">
                  TEACHER 0{index + 1}
                </span>

                <h3>{teacher.name}</h3>
                <h4>{teacher.role}</h4>

                <div className="teacher-profile-info">
                  <p>
                    <BookOpen size={16} />
                    {teacher.qualification}
                  </p>
                  <p>
                    <Award size={16} />
                    {teacher.experience}
                  </p>
                </div>

                <p className="teacher-profile-description">
                  {teacher.description}
                </p>

                <div className="teacher-subjects">
                  {teacher.subjects.map((subject) => (
                    <span key={subject}>
                      <CheckCircle2 size={13} />
                      {subject}
                    </span>
                  ))}
                </div>

                <Link to="/free-trial" className="teacher-contact-link">
                  Book a Free Trial <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="teachers-page-cta">
        <div className="container">
          <h2>Ready to Begin Your Quran Journey?</h2>
          <p>
            Book a free trial and experience personalized Quran learning.
          </p>
          <Link to="/free-trial" className="gold-button">
            Book Your Free Trial <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Teachers;
