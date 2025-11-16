import React, { useState, useRef, useEffect } from 'react';
import './App.css'; // The new global styles
import logo from './assets/Group Feast App Icon.png';
import PillNav from './PillNav';
import GradientText from './GradientText'
import FeatureGrid from './FeatureGrid';
import FeatureStepperSpotlight from './FeatureStepperSpotlight';
import { FlipWords } from "./components/ui/flip-words";
import { Meteors } from "./components/ui/meteors";
// Import Router components
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
// Words used by the FlipWords component
const words = ["smarter", "faster", "easier", "better"];
import FlowPage from './pages/FlowPage2';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
// --- Dummy Page Components (for the demo) ---
const HomePage = () => (
  <></>
);

function App() {
  // Get the current URL path to set the "active" link
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <Meteors number={25} />
      <div className="App"> {/* This class centers everything */}
      {
        location.pathname !== '/get-started' && (
          <>
            <PillNav
              logo={logo}
              logoAlt="GroupFeast Logo"
              items={[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about' },
                { label: 'Flow', href: '/flow' },
                { label: 'Contact', href: '/contact' }
              ]}
              // This line automatically highlights the correct pill
              activeHref={location.pathname}
              // --- THESE ARE THE NEW, PROFESSIONAL COLORS ---
              baseColor="rgba(30, 30, 30, 0.7)"
              pillColor="#ff6600"
              hoveredPillTextColor="#ffffffff"
              pillTextColor="#f0f0f0"
            />

            {/* Only show the hero and Get Started button on the home page ('/') */}
            {location.pathname === '/' && (
              <div className="hero-wrapper">
                <div className="hero">
                  <h1 className="hero-title">
                    <GradientText
                      colors={["orange", "red", "orange", "red", "orange"]}
                      animationSpeed={10}
                      showBorder={false}
                      showBackground={false}
                      className="hero-title"
                    >
                      Group Feast
                    </GradientText>
                  </h1>
                  <p className="hero-subtitle">Smarter Food Ordering. Together.</p>
                  <button
                    className="hero-btn"
                    onClick={() => {
                      navigate('/get-started');
                    }}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            )}
          </>
        )
      }
      
      {location.pathname === '/' && (
        <div className="text-3xl font-medium text-gray-300 leading-tight">
          Your AI powered tool for <FlipWords words={words} verticalOffsetPx={8.5} /> group food ordering.
        </div>
      )}
   
      {/* Header/hero hidden on /get-started - see Routes below */}
      <Routes>
        <Route path="/get-started" element={<GetStartedPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/flow" element={<FlowPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      </div>
    </>
  );
}

// Minimal page that shows only the FeatureGrid on a fresh route
function GetStartedPage() {
  const navigate = useNavigate();

  return (
    <div className="get-started-page" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem', gap: 24 }}>
      <FeatureStepperSpotlight />
      <div>
        <button onClick={() => navigate(-1)} className="hero-btn" style={{ padding: '8px 14px' }}>
          Back
        </button>
      </div>
    </div>
  );
}

export default App;