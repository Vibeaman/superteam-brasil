import React from 'react';
import { Twitter, Linkedin, Instagram, Send } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (path: string) => {
    navigate(path);
  };

  const handleScroll = (id: string) => {
    if (location.pathname === '/') {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    } else {
        navigate('/');
        setTimeout(() => {
            const element = document.getElementById(id);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    }
  };

  return (
    <footer className="bg-[#1b231d] border-t border-[#2f6b3f]/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
             <div className="mb-6">
               <Logo />
             </div>
            <p className="text-[#f7eacb]/60 text-sm leading-relaxed">
              Empowering the next generation of Brazilian builders on Solana. Join the movement.
            </p>
          </div>
          
          <div>
            <h4 className="text-[#f7eacb] font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-[#f7eacb]/60">
              <li>
                  <button onClick={() => handleScroll('events')} className="hover:text-[#ffd23f] transition-colors cursor-pointer bg-transparent border-none p-0 focus:outline-none">
                      Events
                  </button>
              </li>
              <li>
                  <button onClick={() => handleNav('/members')} className="hover:text-[#ffd23f] transition-colors cursor-pointer bg-transparent border-none p-0 focus:outline-none">
                    Members Directory
                  </button>
              </li>
              <li><a href="#" className="hover:text-[#ffd23f] transition-colors">Earn</a></li>
              <li><a href="#" className="hover:text-[#ffd23f] transition-colors">Grants</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#f7eacb] font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-[#f7eacb]/60">
              <li><a href="#" className="hover:text-[#ffd23f] transition-colors">Solana Docs</a></li>
              <li><a href="#" className="hover:text-[#ffd23f] transition-colors">Superteam Global</a></li>
              <li><a href="#" className="hover:text-[#ffd23f] transition-colors">Brand Assets</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#f7eacb] font-bold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-[#f7eacb]/60 hover:text-[#ffd23f] transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-[#f7eacb]/60 hover:text-[#ffd23f] transition-colors"><Send size={20} /></a>
              <a href="#" className="text-[#f7eacb]/60 hover:text-[#ffd23f] transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-[#f7eacb]/60 hover:text-[#ffd23f] transition-colors"><Instagram size={20} /></a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-[#2f6b3f]/30 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-[#f7eacb]/40">
          <p>&copy; {new Date().getFullYear()} Superteam Brazil. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
            <span className="opacity-50">Designed for Builders</span> 🇧🇷
          </div>
        </div>
      </div>
    </footer>
  );
};