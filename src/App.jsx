import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Expereince";
import Services from "./components/Service";
import ServicesSection from "./components/ServiceSection";
import EnquirySection from "./components/EnquirySection";
import BenefitsSection from "./components/BenefitSection";
import Testimonials from "./components/Testimonials";
// import AboutSection from "./components/AboutSection";

import About from "./pages/About";
import CompaniesServices from "./pages/CompanyServices";
import Team from "./pages/Team";
import Contact from "./pages/Contact";


function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <ServicesSection />
      <Services />
      <BenefitsSection />
      <Testimonials />
      <EnquirySection />
      
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<CompaniesServices />} /> 
          <Route path="/team" element={<Team />} /> 
            <Route path="/contact" element={<Contact />} /> 
      </Routes>
      
    </>
  );
}

export default App;