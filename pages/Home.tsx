import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Users, Briefcase, Zap, Trophy, Twitter, Heart, MessageCircle, Repeat2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Section } from '../components/Section';
import { STATS, EVENTS, MEMBERS, FAQS, PARTNERS, TWEETS } from '../constants';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#1b231d]">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div 
              className="lg:w-1/2 text-center lg:text-left"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2f6b3f]/20 border border-[#2f6b3f]/50 mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#008c4c] animate-pulse"></span>
                <span className="text-xs font-medium text-[#f7eacb]/80">The Solana Hub in LATAM</span>
              </motion.div>
              
              <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight text-[#f7eacb] mb-6">
                Build the Future of <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd23f] via-[#008c4c] to-[#2f6b3f]">
                  Web3 in Brazil
                </span>
              </motion.h1>
              
              <motion.p variants={fadeInUp} className="text-lg text-[#f7eacb]/70 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Superteam Brazil is a community of the best developers, creatives, and founders. We provide the mentorship, funding, and distribution you need to win.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a 
                  href="https://discord.com/invite/superteambrasil" 
                  className="px-8 py-4 bg-[#ffd23f] text-[#1b231d] rounded-lg font-bold hover:bg-[#f7eacb] transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,210,63,0.2)]"
                >
                  Join Community <ArrowRight size={20} />
                </a>
                <button 
                  onClick={() => document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 bg-[#2f6b3f]/20 text-[#f7eacb] rounded-lg font-semibold border border-[#2f6b3f] hover:bg-[#2f6b3f]/30 transition-all backdrop-blur-sm"
                >
                  Explore Opportunities
                </button>
              </motion.div>
            </motion.div>

            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <div className="bg-[#1b231d] border border-[#2f6b3f] rounded-2xl p-4 md:p-6 shadow-2xl group">
                    <div className="relative rounded-lg overflow-hidden">
                        <img 
                            src="https://images.unsplash.com/photo-1564659907532-6b5f98c8e70f?q=80&w=2000&auto=format&fit=crop" 
                            alt="Christ the Redeemer at sunset overlooking Rio de Janeiro" 
                            className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1b231d] via-[#1b231d]/90 to-transparent p-6 pt-12">
                            <p className="text-[#f7eacb] font-mono text-sm tracking-wide flex items-center gap-2">
                               <span className="w-1.5 h-1.5 rounded-full bg-[#008c4c] shadow-[0_0_5px_#008c4c]"></span>
                               Rio de Janeiro, Brazil
                            </p>
                        </div>
                    </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="py-12 border-y border-[#2f6b3f]/30 bg-[#2f6b3f]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             {STATS.map((stat, index) => (
               <div key={index} className="text-center">
                 <h3 className="text-3xl md:text-5xl font-bold text-[#f7eacb] mb-2">
                   {stat.prefix}{stat.value}{stat.suffix}
                 </h3>
                 <p className="text-[#008c4c] uppercase tracking-wider text-xs font-bold">{stat.label}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* 3. Mission / What We Do - Asymmetric Cards */}
      <Section id="mission">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#f7eacb] mb-4">Empowering Builders</h2>
            <p className="text-[#f7eacb]/70 max-w-2xl mx-auto">
              We focus on four key pillars to help the ecosystem grow and thrive in Latin America.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(250px,auto)]">
            {[
              { 
                icon: <Briefcase className="text-[#ffd23f]" size={36} />, 
                title: 'Earn Opportunities', 
                desc: 'Access paid bounties and grants from top Solana protocols directly through Superteam Earn.', 
                span: 'md:col-span-7',
                bgClass: 'bg-gradient-to-br from-[#1b231d] to-[#2f6b3f]/20'
              },
              { 
                icon: <Zap className="text-[#008c4c]" size={36} />, 
                title: 'Education', 
                desc: 'Learn Rust, Anchor, and full-stack Web3 dev through our intensive bootcamps.', 
                span: 'md:col-span-5',
                bgClass: 'bg-[#1b231d]'
              },
              { 
                icon: <Users className="text-[#f7eacb]" size={36} />, 
                title: 'Mentorship', 
                desc: 'Direct feedback from industry experts and successful founders to accelerate your growth.', 
                span: 'md:col-span-5',
                bgClass: 'bg-[#1b231d]'
              },
              { 
                icon: <Trophy className="text-[#ffd23f]" size={36} />, 
                title: 'Hackathons', 
                desc: 'Support to win global hackathons like Solana Radar and Hyperdrive. We have generated millions in winnings for our members.', 
                span: 'md:col-span-7',
                bgClass: 'bg-gradient-to-bl from-[#1b231d] to-[#ffd23f]/10'
              },
              { 
                icon: <Calendar className="text-[#008c4c]" size={36} />, 
                title: 'Events', 
                desc: 'Regular IRL meetups, demo days, and hacker houses across Brazil.', 
                span: 'md:col-span-6',
                bgClass: 'bg-[#1b231d]'
              },
              { 
                icon: <ArrowRight className="text-[#f7eacb]" size={36} />, 
                title: 'Start a Project', 
                desc: 'Founder support program to take your idea from concept to mainnet launch.', 
                span: 'md:col-span-6',
                bgClass: 'bg-[#1b231d]'
              },
            ].map((card, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className={`${card.span} ${card.bgClass} relative border border-[#2f6b3f]/40 p-8 rounded-2xl hover:border-[#ffd23f]/40 transition-all group shadow-lg flex flex-col justify-between overflow-hidden`}
              >
                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#2f6b3f]/10 to-transparent rounded-bl-3xl -mr-4 -mt-4 group-hover:from-[#ffd23f]/10 transition-colors"></div>

                <div>
                  <div className="bg-[#2f6b3f]/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-[#2f6b3f]/50 shadow-[0_0_15px_rgba(0,140,76,0.1)]">
                    {card.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-[#f7eacb] mb-4">{card.title}</h3>
                </div>
                <p className="text-[#f7eacb]/60 leading-relaxed text-lg">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* 4. Events */}
      <Section id="events" className="bg-[#2f6b3f]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-[#f7eacb] mb-2">Upcoming Events</h2>
              <p className="text-[#f7eacb]/60">Join us IRL or Online.</p>
            </div>
            <a href="https://lu.ma" target="_blank" rel="noreferrer" className="text-[#008c4c] hover:text-[#ffd23f] font-semibold flex items-center gap-2 transition-colors">
              View Calendar <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {EVENTS.map((event) => (
              <div key={event.id} className="group relative overflow-hidden rounded-xl bg-[#1b231d] border border-[#2f6b3f]/40 hover:border-[#008c4c]/50 transition-all shadow-lg">
                <div className="aspect-video overflow-hidden">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold px-2 py-1 bg-[#2f6b3f]/30 text-[#f7eacb] rounded uppercase border border-[#2f6b3f]/50">{event.type}</span>
                    <span className="text-sm text-[#f7eacb]/50 font-mono">{event.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#f7eacb] mb-2">{event.title}</h3>
                  <p className="text-sm text-[#f7eacb]/60 mb-4">{event.location}</p>
                  <button className="w-full py-2 bg-[#2f6b3f]/20 hover:bg-[#2f6b3f]/40 text-[#f7eacb] rounded font-medium transition-colors text-sm border border-[#2f6b3f]/50">
                    Register Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 5. Members Preview */}
      <Section id="members">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#f7eacb] mb-4">Meet the Community</h2>
            <p className="text-[#f7eacb]/70">The brightest minds in the Brazilian Web3 ecosystem.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {MEMBERS.slice(0, 4).map((member) => (
              <div key={member.id} className="bg-[#1b231d] p-6 rounded-xl border border-[#2f6b3f]/30 flex flex-col items-center text-center hover:bg-[#2f6b3f]/10 transition-all hover:border-[#ffd23f]/30">
                <img src={member.image} alt={member.name} className="w-24 h-24 rounded-full mb-4 border-2 border-[#2f6b3f]" />
                <h3 className="text-lg font-bold text-[#f7eacb]">{member.name}</h3>
                <p className="text-sm text-[#f7eacb]/60 mb-3">{member.role}</p>
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  {member.tags.slice(0, 2).map((tag, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-wider px-2 py-1 bg-[#2f6b3f]/20 text-[#f7eacb]/80 rounded-full border border-[#2f6b3f]/30">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button 
              onClick={() => navigate('/members')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#f7eacb]/5 hover:bg-[#f7eacb]/10 text-[#f7eacb] border border-[#f7eacb]/10 rounded-full font-semibold transition-all focus:outline-none"
            >
              View Member Directory <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </Section>

      {/* 6. Partners */}
      <Section className="py-16">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-[#2f6b3f] uppercase tracking-widest text-sm font-bold mb-10">TRUSTED BY ECOSYSTEM LEADERS</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
              {PARTNERS.map((partner) => (
                <a 
                  key={partner.name}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group transition-opacity duration-300 opacity-80 hover:opacity-100"
                >
                   <img 
                     src={partner.logo} 
                     alt={partner.name} 
                     className="h-[60px] w-auto max-w-[140px] object-contain rounded-xl grayscale group-hover:grayscale-0 transition-all duration-300"
                   />
                </a>
              ))}
            </div>
         </div>
      </Section>

      {/* 7. Wall of Love (Twitter) */}
      <Section className="bg-[#2f6b3f]/5">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-10">
              <Twitter className="text-[#008c4c]" size={28} />
              <h2 className="text-3xl font-bold text-[#f7eacb]">Community Chatter</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TWEETS.map((tweet) => (
                <motion.a 
                  key={tweet.id}
                  href={tweet.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className="bg-[#1b231d] p-6 rounded-xl border border-[#2f6b3f]/30 hover:border-[#008c4c]/60 transition-all shadow-lg flex flex-col h-full"
                >
                  <div className="flex items-start justify-between mb-4">
                     <div className="flex items-center gap-3">
                        <img src={tweet.avatar} alt={tweet.name} className="w-10 h-10 rounded-full bg-[#2f6b3f]/40 object-cover" />
                        <div>
                          <p className="font-bold text-[#f7eacb] text-sm">{tweet.name}</p>
                          <p className="text-[#f7eacb]/50 text-xs">{tweet.handle}</p>
                        </div>
                     </div>
                     <Twitter size={16} className="text-[#008c4c]" />
                  </div>
                  <p className="text-[#f7eacb]/80 text-sm leading-relaxed mb-6 flex-grow">
                    {tweet.content}
                  </p>
                  <div className="flex items-center justify-between text-[#f7eacb]/40 text-xs pt-4 border-t border-[#2f6b3f]/30">
                     <span>{tweet.date}</span>
                     <div className="flex gap-4">
                        <span className="flex items-center gap-1 hover:text-red-400 transition-colors"><Heart size={12} /> {tweet.likes}</span>
                        <span className="flex items-center gap-1 hover:text-green-400 transition-colors"><Repeat2 size={12} /> {tweet.retweets}</span>
                     </div>
                  </div>
                </motion.a>
              ))}
            </div>
         </div>
      </Section>

      {/* 8. FAQ */}
      <Section id="faq">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-[#f7eacb] mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <details key={index} className="group bg-[#2f6b3f]/10 rounded-lg border border-[#2f6b3f]/30 open:bg-[#2f6b3f]/20 transition-all">
                <summary className="flex justify-between items-center cursor-pointer p-6 font-medium text-lg text-[#f7eacb] list-none hover:text-[#ffd23f] transition-colors">
                  {faq.question}
                  <span className="transition-transform group-open:rotate-180 text-[#008c4c]">
                    <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                  </span>
                </summary>
                <div className="text-[#f7eacb]/70 mt-3 p-6 pt-0 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* 9. Join CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#008c4c]/20 via-[#1b231d] to-[#2f6b3f]/20"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-[#f7eacb] mb-6">Ready to Build?</h2>
          <p className="text-xl text-[#f7eacb]/80 mb-10">
            Join the Discord, find a team, and ship your first project on Solana.
          </p>
          <a href="https://discord.com/invite/superteambrasil" className="inline-block px-10 py-4 bg-[#f7eacb] text-[#1b231d] rounded-full font-bold text-lg hover:scale-105 hover:bg-[#ffd23f] transition-all shadow-[0_0_30px_rgba(247,234,203,0.2)]">
            Join Superteam Brazil
          </a>
        </div>
      </section>

    </div>
  );
};