import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Twitter, Filter } from 'lucide-react';
import { MEMBERS } from '../constants';
import { FilterType } from '../types';

const FILTERS: FilterType[] = ['All', 'Core Team', 'Rust', 'Frontend', 'Design', 'Content', 'Growth'];

export const Members: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMembers = useMemo(() => {
    return MEMBERS.filter((member) => {
      const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            member.company.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (activeFilter === 'All') return matchesSearch;
      
      return matchesSearch && member.tags.includes(activeFilter);
    }).sort((a, b) => {
        // Core Team first
        return (a.isCore === b.isCore) ? 0 : a.isCore ? -1 : 1;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="bg-[#1b231d] min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-[#f7eacb] mb-4">Member Directory</h1>
          <p className="text-[#f7eacb]/70 text-lg">Connect with the best talent in the Brazilian Solana ecosystem.</p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === filter
                    ? filter === 'Core Team' 
                        ? 'bg-gradient-to-r from-[#ffd23f] to-[#e6bd35] text-[#1b231d] shadow-lg'
                        : 'bg-[#f7eacb] text-[#1b231d] shadow-lg'
                    : 'bg-[#2f6b3f]/20 text-[#f7eacb]/70 hover:bg-[#2f6b3f]/40 border border-[#2f6b3f]/30'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search members..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1b231d] border border-[#2f6b3f] rounded-lg pl-10 pr-4 py-2 text-[#f7eacb] placeholder-[#f7eacb]/30 focus:outline-none focus:border-[#ffd23f] transition-colors"
            />
            <Search className="absolute left-3 top-2.5 text-[#f7eacb]/50" size={18} />
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredMembers.map((member) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={member.id}
                className={`relative group bg-[#1b231d] rounded-xl p-6 border transition-all shadow-lg ${
                    member.isCore 
                    ? 'border-[#ffd23f]/50 hover:border-[#ffd23f]' 
                    : 'border-[#2f6b3f]/40 hover:border-[#008c4c]/60'
                }`}
              >
                <div className="flex flex-col items-center text-center">
                    <div className="relative">
                        <img 
                            src={member.image} 
                            alt={member.name} 
                            className={`w-24 h-24 rounded-full mb-4 object-cover ${member.isCore ? 'ring-2 ring-[#ffd23f] ring-offset-2 ring-offset-[#1b231d]' : 'ring-1 ring-[#2f6b3f]'}`} 
                        />
                        {member.isCore && (
                             <div className="absolute -bottom-2 -right-2 bg-[#ffd23f] text-[#1b231d] text-[10px] font-bold px-2 py-0.5 rounded-full">
                                CORE
                             </div>
                        )}
                    </div>
                  
                  <h3 className="text-lg font-bold text-[#f7eacb] mb-1">{member.name}</h3>
                  <p className="text-[#f7eacb]/60 text-sm mb-4">{member.role} @ {member.company}</p>
                  
                  <div className="flex flex-wrap justify-center gap-2 mb-6">
                    {member.tags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="text-[10px] uppercase tracking-wider px-2 py-1 bg-[#2f6b3f]/10 border border-[#2f6b3f]/30 text-[#f7eacb]/80 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a 
                    href={member.twitter} 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-full py-2 flex items-center justify-center gap-2 bg-[#2f6b3f]/20 hover:bg-[#2f6b3f]/40 text-[#f7eacb] rounded-lg transition-colors border border-[#2f6b3f]/30"
                  >
                    <Twitter size={16} /> <span className="text-sm">Connect</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredMembers.length === 0 && (
            <div className="text-center py-20">
                <p className="text-[#f7eacb]/50">No members found matching your criteria.</p>
            </div>
        )}

      </div>
    </div>
  );
};