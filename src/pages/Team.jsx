
import React from "react";
import "./Team.css";
import Footer from "../components/Footer";

const teamMembers = [
  {
    name: "Pankaj",
    role: "Founder & Tax Consultant",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=700",
    description:
      "Leading businesses with reliable taxation solutions and professional financial guidance.",
    experience: "10+ Years Experience",
  },
  {
    name: "Finance Expert",
    role: "Finance & GST Specialist",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=700",
    description:
      "Specializing in GST compliance, financial planning, returns and business taxation.",
    experience: "Expert Financial Support",
  },
  {
    name: "Business Consultant",
    role: "Business & Compliance Advisor",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=700",
    description:
      "Helping entrepreneurs establish, manage and grow their businesses with confidence.",
    experience: "Business Advisory",
  },
];

const expertise = [
  "Income Tax & ITR Filing",
  "GST Registration & Returns",
  "Company Incorporation",
  "ROC & LLP Compliance",
  "Business Licensing",
  "Financial Consultancy",
];

const Team = () => {
  return (
    <>
    <div className="team-page">

      {/* Hero Section */}
      <section className="team-hero">
        <div className="team-hero-content">
          <span className="team-tag">THE PEOPLE BEHIND OUR SUCCESS</span>
          <h1>Meet Our <span>Expert Team</span></h1>
          <p>
            A dedicated team of professionals committed to providing
            reliable taxation, financial and business compliance
            solutions to help your business grow.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="team-heading">
          <span className="section-label">OUR PROFESSIONALS</span>
          <h2>Meet The People Behind Our Work</h2>
          <p>
            Our experienced professionals bring knowledge, dedication
            and practical expertise to every client relationship.
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div className="team-card" key={index}>
              <div className="team-image">
                <img src={member.image} alt={member.name} />
                <span className="team-number">
                  0{index + 1}
                </span>
              </div>

              <div className="team-info">
                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <p>{member.description}</p>

                <div className="team-experience">
                  <span>✓</span> {member.experience}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Team */}
      <section className="team-about">
        <div className="team-about-left">
          <span className="section-label">WHY WORK WITH US</span>
          <h2>Professional Expertise. Personal Commitment.</h2>
          <p>
            At Pankaj The Taxation, we believe that every business
            deserves dependable professional support. Our team
            works to simplify complex taxation and compliance
            requirements so you can focus on what matters most –
            growing your business.
          </p>
          <p>
            From individuals and startups to established businesses,
            we aim to provide practical solutions, transparent
            communication and dependable assistance.
          </p>
        </div>

        <div className="team-about-right">
          <div className="about-feature">
            <span>01</span>
            <div>
              <h3>Client First Approach</h3>
              <p>Solutions designed around your business needs.</p>
            </div>
          </div>

          <div className="about-feature">
            <span>02</span>
            <div>
              <h3>Professional Guidance</h3>
              <p>Expert assistance for taxation and compliance.</p>
            </div>
          </div>

          <div className="about-feature">
            <span>03</span>
            <div>
              <h3>Reliable Support</h3>
              <p>Dedicated assistance at every step.</p>
            </div>
          </div>

          <div className="about-feature">
            <span>04</span>
            <div>
              <h3>Business Growth</h3>
              <p>Helping businesses move forward confidently.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="team-expertise">
        <div className="team-heading">
          <span className="section-label">OUR EXPERTISE</span>
          <h2>How We Help Your Business</h2>
          <p>
            Comprehensive professional services under one roof.
          </p>
        </div>

        <div className="expertise-grid">
          {expertise.map((item, index) => (
            <div className="expertise-item" key={index}>
              <span>✓</span>
              <h3>{item}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="team-cta">
        <div>
          <span>LET'S WORK TOGETHER</span>
          <h2>Need Professional Tax & Business Assistance?</h2>
          <p>
            Our team is ready to help you with your taxation
            and business compliance requirements.
          </p>
        </div>

        <a href="tel:8285620650" className="team-cta-btn">
          Contact Our Team →
        </a>
      </section>

    </div>
    <Footer />
    </>
  );
};

export default Team;
