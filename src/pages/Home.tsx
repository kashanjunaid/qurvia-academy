
import {
  BookOpen,
  GraduationCap,
  Clock,
  Globe,
  Star,
  ArrowRight,
  CheckCircle2,
  Users,
  Heart,
  
  MessageCircle,
  BookMarked,
  Award,
  Languages,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


const courses = [
  {
    number: "01",
    level: "Beginners · Children & Adults",
    title: "Basic Noorani Qaida",
    description: "Learn Arabic letters, pronunciation and the basics of Quran reading.",
    icon: BookOpen,
  },
  {
    number: "02",
    level: "Beginners · Children & Adults",
    title: "The Foundation Course",
    description: "Build a strong foundation with essential Arabic reading skills.",
    icon: GraduationCap,
  },
  {
    number: "03",
    level: "Beginner to Intermediate",
    title: "Quran Recitation (Nazra)",
    description: "Develop fluent Quran reading with proper pronunciation.",
    icon: BookMarked,
  },
  {
    number: "04",
    level: "All Levels",
    title: "Tajweed Course",
    description: "Learn the rules of Tajweed for accurate Quran recitation.",
    icon: Star,
  },
  {
    number: "05",
    level: "Children & Adults",
    title: "Hifz Program (Memorization)",
    description: "Memorize the Holy Quran with structured lessons and revision.",
    icon: Award,
  },
  {
    number: "06",
    level: "Readers Who Want Meaning",
    title: "Quran Translation & Understanding",
    description: "Understand the meanings and messages of the Holy Quran.",
    icon: Languages,
  },
];

const Home = () => {
  return (
    <div className="website">
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="decoration-one hero-decoration" />
        <div className="decoration-two hero-decoration" />

        <div className="container hero-content">
          <div className="hero-label">
            <Sparkles size={15} />
            PERSONALIZED ONLINE QURAN LEARNING
          </div>

          <h1>
            Learn Quran.
            <br />
            Build <span>Faith.</span>
            Grow Together.
          </h1>

          <p className="hero-description">
            Begin a beautiful journey of Quran learning with personalized
            online classes for children and adults around the world.
          </p>

          <div className="hero-actions">
            <Link to="/free-trial" className="gold-button">
              Book a Free Trial <ArrowRight size={16} />
            </Link>

            <Link to="/courses" className="outline-button">
              Explore Courses
            </Link>
          </div>

          <div className="hero-visual">
            <div className="circle circle-one" />
            <div className="circle circle-two" />
            <div className="circle circle-three" />

            <div className="hero-book">
              <BookOpen size={85} strokeWidth={1.2} />
              <div className="arabic-text">القرآن الكريم</div>
              <p>THE HOLY QURAN</p>
              <span />
              <small>Learn • Understand • Practice</small>
            </div>

            <div className="floating-card">
              <GraduationCap size={25} />
              <div>
                <strong>Personal Learning</strong>
                <small>One-to-one Quran classes</small>
              </div>
            </div>

            <div className="floating-star">
              <Star size={15} fill="currentColor" />
              Learn with Confidence
            </div>
          </div>

          <div className="hero-stats">
            <div>
              <strong>1-on-1</strong>
              <span>Personal Classes</span>
            </div>
            <div>
              <strong>Flexible</strong>
              <span>Class Timings</span>
            </div>
            <div>
              <strong>Worldwide</strong>
              <span>Online Learning</span>
            </div>
          </div>
        </div>
      </section>

    {/* ABOUT SECTION */}
<section className="section about-section">
  <div className="container about-grid">

    <div className="about-image">
      <img
        src="/images/quran-child.jpg"
        alt="A child reading the Holy Quran"
      />
    </div>

    <div className="about-content">
      <span className="eyebrow">WELCOME TO QURVIA</span>

      <h2>
        A Meaningful Journey Towards Understanding the Quran
      </h2>

      <p>
        Qurvia International Quran Academy provides personalized online
        Quran education for children and adults. Our aim is to make Quran
        learning simple, accessible and meaningful through individual
        attention and a supportive learning environment.
      </p>

      <Link to="/about" className="text-link">
        Discover Our Story <ArrowRight size={16} />
      </Link>
    </div>

  </div>
</section>

      {/* WHY CHOOSE QURVIA */}
      <section className="section benefits-section center">
        <div className="container">
          <span className="eyebrow">WHY CHOOSE QURVIA</span>
          <h2>Learning Made Simple & Meaningful</h2>

          <p className="section-intro">
            A comfortable and personalized way to connect with the Holy Quran.
          </p>

          <div className="benefit-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <Users size={26} />
              </div>
              <h3>One-to-One Classes</h3>
              <p>
                Personal attention according to each student's learning pace.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <Clock size={26} />
              </div>
              <h3>Flexible Timings</h3>
              <p>
                Choose suitable class timings according to your schedule.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <Globe size={26} />
              </div>
              <h3>Learn From Anywhere</h3>
              <p>
                Join online Quran classes from anywhere in the world.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <Heart size={26} />
              </div>
              <h3>Personal Guidance</h3>
              <p>
                Learn in a friendly, supportive and comfortable environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COURSES SECTION */}
      <section className="section courses-section center">
        <div className="container">
          <span className="eyebrow">OUR COURSES</span>
          <h2>Explore Our Quran Learning Programs</h2>

          <p className="section-intro">
            Choose the right learning path for yourself or your children.
          </p>

          <div className="home-courses-grid">
            {courses.slice(0, 3).map((course) => {
              const Icon = course.icon;

              return (
                <div className="home-course-card" key={course.number}>
                  <div className="home-course-top">
                    <span className="home-course-icon">
                        <Icon size={28} strokeWidth={1.8} />
                    </span>
                    </div>

                  <span className="home-course-level">
                    {course.level}
                  </span>

                  <h3>{course.title}</h3>

                  <p>{course.description}</p>

                  <div className="home-course-buttons">
                    <Link to="/free-trial" className="home-enroll-btn">
                      Enroll Now <ArrowRight size={15} />
                    </Link>

                    <button
                      type="button"
                      className="home-whatsapp-btn"
                    >
                      <MessageCircle size={15} />
                      Ask on WhatsApp
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="courses-view-all">
            <Link to="/courses" className="green-button">
              View All Courses <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section steps-section center">
        <div className="container">
          <span className="eyebrow light-eyebrow">HOW IT WORKS</span>
          <h2>Start Learning in Three Simple Steps</h2>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <h3>Get in Touch</h3>
              <p>
                Contact us and tell us about your Quran learning goals.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">02</div>
              <h3>Book a Free Trial</h3>
              <p>
                Experience a personalized online Quran learning session.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">03</div>
              <h3>Begin Your Journey</h3>
              <p>
                Start your regular lessons and grow your Quran knowledge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TEACHER SECTION */}
      {/* TEACHERS SECTION */}
<section className="section teacher-section center">
  <div className="container">
    <span className="eyebrow">MEET OUR TEACHERS</span>

    <h2>Learn from Dedicated Quran Teachers</h2>

    <p className="section-intro">
      Meet our experienced teaching team, committed to making
      Quran learning easy, meaningful and enjoyable.
    </p>

    <div className="teachers-grid">

      <div className="teacher-card">
        <div className="teacher-avatar">
          <GraduationCap size={48} />
        </div>
        <h3>Ustadha Ayesha</h3>
        <span>Quran & Tajweed Teacher</span>
        <p>
          Specializing in Quran recitation, Tajweed rules
          and beginner-level Quran education.
        </p>
      </div>

      <div className="teacher-card">
        <div className="teacher-avatar">
          <GraduationCap size={48} />
        </div>
        <h3>Ustadh Muhammad</h3>
        <span>Quran & Hifz Teacher</span>
        <p>
          Focused on Quran memorization, revision
          and improving recitation skills.
        </p>
      </div>

      <div className="teacher-card">
        <div className="teacher-avatar">
          <GraduationCap size={48} />
        </div>
        <h3>Ustadha Fatima</h3>
        <span>Quran & Islamic Studies Teacher</span>
        <p>
          Helping children and adults develop
          Quran reading and understanding skills.
        </p>
      </div>

    </div>

    <div className="teachers-view-all">
      <Link to="/teachers" className="green-button">
        View All Teachers <ArrowRight size={16} />
      </Link>
    </div>
  </div>
</section>

      {/* FREE TRIAL SECTION */}
      <section className="section trial-section center">
        <div className="container">
          <div className="trial-box">
            <BookOpen size={40} />

            <span className="eyebrow">YOUR JOURNEY STARTS HERE</span>

            <h2>Take Your First Step Towards Quran Learning</h2>

            <p>
              Book your free trial class and experience personalized
              online Quran education.
            </p>

            <Link to="/free-trial" className="gold-button">
              Book Your Free Trial <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section contact-section center">
        <div className="container">
          <span className="eyebrow">LET'S CONNECT</span>

          <h2>Have Questions About Our Courses?</h2>

          <p>
            We would love to help you choose the right Quran learning course.
            Get in touch with us today.
          </p>

          <Link to="/contact" className="green-button">
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
