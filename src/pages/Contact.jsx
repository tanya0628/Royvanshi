
import React from "react";
import "./contact.css";
import Footer from "../components/Footer";

const Contact = () => {

  const services = [
    "Income Tax & ITR Filing",
    "GST Registration & Returns",
    "Company Incorporation",
    "ROC & LLP Compliance",
    "FSSAI / Food Licence",
    "Trademark Registration",
    "Digital Signature Certificate",
    "MSME Registration",
    "PAN / TAN Services",
    "Import Export Code (IEC)",
    "Audit & Financial Consultancy",
    "Other Services",
  ];

  return (
    <>
    <div className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-tag">WE ARE HERE TO HELP</span>

          <h1>
            Get In <span>Touch With Us</span>
          </h1>

          <p>
            Have questions about taxation, GST, business registration
            or compliance? Our team is ready to assist you with
            professional guidance and reliable solutions.
          </p>

          <div className="contact-breadcrumb">
            Home <span>/</span> Contact Us
          </div>
        </div>
      </section>

      {/* CONTACT MAIN SECTION */}
      <section className="contact-main">

        {/* LEFT CONTACT INFORMATION */}
        <div className="contact-info">

          <span className="section-label">CONTACT INFORMATION</span>

          <h2>Let's Discuss Your Business Needs</h2>

          <p className="contact-intro">
            Whether you are an individual, startup or established
            business, we are here to simplify your taxation and
            compliance requirements.
          </p>

          <div className="contact-info-list">

            <div className="contact-info-card">
              <div className="contact-icon">☎</div>
              <div>
                <h3>Call Us</h3>
                <a href="tel:8285620650">+91 82856 20650</a>
                <p>Speak with our team for assistance.</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon">✉</div>
              <div>
                <h3>Email Us</h3>
                <a href="mailto:pankajthetaxation@gmail.com">
                  pankajthetaxation@gmail.com
                </a>
                <p>Send us your queries anytime.</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon">⌖</div>
              <div>
                <h3>Our Service Location</h3>
                <p>Delhi NCR, India</p>
                <p>Serving clients across Delhi NCR.</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon">◷</div>
              <div>
                <h3>Business Enquiries</h3>
                <p>Connect with us for professional assistance.</p>
                <p>Our team will get back to you.</p>
              </div>
            </div>

          </div>

        </div>

        {/* ENQUIRY FORM */}
        <div className="contact-form-wrapper">

          <div className="form-heading">
            <span className="section-label">SEND AN ENQUIRY</span>
            <h2>How Can We Help You?</h2>
            <p>
              Fill out the form below and our team will contact you.
            </p>
          </div>

          <form
            className="contact-form"
            action="https://formsubmit.co/pankajthetaxation@gmail.com"
            method="POST"
          >

            <input
              type="hidden"
              name="_subject"
              value="New Enquiry - Pankaj The Taxation"
            />

            <input
              type="hidden"
              name="_template"
              value="table"
            />

            <div className="form-row">

              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="Name"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="Email"
                  placeholder="Enter your email"
                  required
                />
              </div>

            </div>

            <div className="form-row">

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="Phone"
                  placeholder="Enter 10 digit mobile number"
                  pattern="[6-9][0-9]{9}"
                  maxLength="10"
                  required
                />
              </div>

              <div className="form-group">
                <label>Select Service *</label>
                <select name="Service" required defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>

                  {services.map((service, index) => (
                    <option key={index} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="Subject"
                placeholder="Enter enquiry subject"
              />
            </div>

            <div className="form-group">
              <label>Your Message *</label>
              <textarea
                name="Message"
                rows="5"
                placeholder="Tell us how we can help you..."
                required
              ></textarea>
            </div>

            <div className="form-privacy">
              <input type="checkbox" id="contact-consent" required />
              <label htmlFor="contact-consent">
                I agree to be contacted regarding my enquiry.
              </label>
            </div>

            <button type="submit" className="contact-submit-btn">
              Submit Enquiry <span>→</span>
            </button>

            <p className="form-note">
              Your information will be used to respond to your enquiry.
            </p>

          </form>

        </div>

      </section>

      {/* WHY CONTACT US */}
      <section className="contact-benefits">

        <div className="contact-section-heading">
          <span className="section-label">WHY CHOOSE US</span>
          <h2>Professional Support You Can Rely On</h2>
          <p>
            We make business taxation and compliance simpler
            through dedicated professional assistance.
          </p>
        </div>

        <div className="benefit-grid">

          <div className="benefit-card">
            <div className="benefit-icon">✓</div>
            <h3>Expert Guidance</h3>
            <p>
              Get professional assistance for taxation,
              registration and compliance matters.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">◎</div>
            <h3>Client Focused</h3>
            <p>
              We understand your requirements and
              provide solutions according to your needs.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">♧</div>
            <h3>Reliable Assistance</h3>
            <p>
              Get dedicated support throughout your
              business compliance journey.
            </p>
          </div>

        </div>

      </section>

      {/* FINAL CTA */}
      <section className="contact-cta">
        <div>
          <span>NEED PROFESSIONAL ASSISTANCE?</span>
          <h2>Let's Take Your Business Forward.</h2>
          <p>
            Connect with Pankaj The Taxation for taxation
            and business compliance assistance.
          </p>
        </div>

        <a href="tel:8285620650">
          Call Us Now →
        </a>
      </section>

    </div>
     <Footer />
    </>
  );
};

export default Contact;
