import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Features from './pages/Features';
import Ambulance from './pages/Ambulance';
import Technology from './pages/Technology';
import HowItWorks from './pages/HowItWorks';
import Contact from './pages/Contact';
import SymptomCheckerPage from './pages/SymptomCheckerPage';  // ⬅️ added

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/features" element={<Features />} />
            <Route path="/ambulance" element={<Ambulance />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/contact" element={<Contact />} />

            {/* New Symptom Checker route */}
            <Route path="/symptom-checker" element={<SymptomCheckerPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
