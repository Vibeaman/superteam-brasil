import React from 'react';
import { MemoryRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Members } from './pages/Members';
import { SoccerCursor } from './components/SoccerCursor';
import { useEffect } from 'react';

// Scroll to top wrapper
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <SoccerCursor />
      {/* Updated bg color and selection colors based on palette */}
      <div className="min-h-screen bg-[#1b231d] text-[#f7eacb] font-sans selection:bg-[#008c4c]/40 selection:text-[#ffd23f]">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/members" element={<Members />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;