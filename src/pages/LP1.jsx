import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Overview from "../components/Overview";
import Courses from "../components/Courses";
import LeadForm from "../components/LeadForm";
import Footer from "../components/Footer";
import FeesModal from "../components/FeesModal";

export default function LP1() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Check for #fees hash when component mounts
    if (window.location.hash === '#fees') {
      setShowModal(true);
    }

    // Listen for hash changes
    const handleHashChange = () => {
      setShowModal(window.location.hash === '#fees');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleModalToggle = (show) => {
    setShowModal(show);
    if (show) {
      window.location.hash = 'fees';
    } else {
      // Remove the hash without causing a page jump
      history.pushState('', document.title, window.location.pathname + window.location.search);
    }
  };

  return (
    <>
      <Navbar title="TechVille University" />
      <Hero university="TechVille University" cta={() => handleModalToggle(true)} />
      <Overview />
      <Courses />
      <LeadForm />
      <Footer />
      <FeesModal show={showModal} close={() => handleModalToggle(false)} />
    </>
  );
}
