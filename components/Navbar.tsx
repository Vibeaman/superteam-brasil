import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (path: string) => {
    if (path.startsWith('/#')) {
      const sectionId = path.replace('/#', '');
      if (location.pathname === '/') {
        handleScrollToSection(sectionId);
      } else {
        navigate('/');
        // Wait for navigation to complete before scrolling
        setTimeout(() => handleScrollToSection(sectionId), 100);
      }
    } else {
      navigate(path);
    }
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Mission', path: '/#mission' },
    { name: 'Events', path: '/#events' },
    { name: 'Members', path: '/members' },
    { name: 'FAQ', path: '/#faq' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled || isOpen ? 'bg-[#1b231d]/90 backdrop-blur-md border-b border-[#f7eacb]/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button 
            className="flex-shrink-0 cursor-pointer focus:outline-none hover:opacity-90 transition-opacity" 
            onClick={() => navigate('/')}
          >
            <Logo />
          </button>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.path)}
                  className="text-[#f7eacb]/70 hover:text-[#ffd23f] hover:shadow-[0_0_20px_rgba(0,140,76,0.3)] transition-all px-3 py-2 rounded-md text-sm font-medium cursor-pointer focus:outline-none bg-transparent border-none"
                >
                  {link.name}
                </button>
              ))}
              <a
                href="https://discord.com/invite/superteambrasil"
                target="_blank"
                rel="noreferrer"
                className="bg-[#f7eacb]/10 hover:bg-[#f7eacb]/20 border border-[#f7eacb]/20 text-[#f7eacb] px-5 py-2 rounded-full text-sm font-semibold transition-all"
              >
                Join Discord
              </a>
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-[#f7eacb]/70 hover:text-[#ffd23f] hover:bg-[#2f6b3f]/20 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#1b231d]/95 backdrop-blur-xl border-b border-[#f7eacb]/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.path)}
                className="text-[#f7eacb]/80 hover:text-[#ffd23f] block w-full text-left px-3 py-2 rounded-md text-base font-medium cursor-pointer focus:outline-none"
              >
                {link.name}
              </button>
            ))}
            <a
               href="https://discord.com/invite/superteambrasil"
               target="_blank"
               rel="noreferrer"
               className="w-full text-center block bg-gradient-to-r from-[#008c4c] to-[#2f6b3f] text-[#f7eacb] px-5 py-3 rounded-md text-base font-bold mt-4"
             >
               Join Community
             </a>
          </div>
        </div>
      )}
    </nav>
  );
};