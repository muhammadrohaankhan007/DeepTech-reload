
import React from 'react';
import { ArrowRight, Calendar, User, Target, Rocket, ShieldCheck, Zap, Beaker, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { SUMMIT_PILLARS, BLOG_POSTS, TEAM_MEMBERS } from '../constants';
import { TechCore, DNAAnimation, CircuitNode, DataStream, DeepVisionGraphic } from '../components/AnimatedTech';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* 🔹 HERO SECTION: Professional Premium Layout */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 overflow-hidden grid-bg">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl h-[800px] opacity-20">
            <TechCore className="w-full h-full" />
          </div>
          <div className="absolute top-1/4 left-0 w-64 h-64 opacity-10">
            <DNAAnimation className="w-full h-full" />
          </div>
          <div className="absolute bottom-1/4 right-0 w-64 h-64 opacity-10 rotate-180">
            <DNAAnimation className="w-full h-full" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 text-center space-y-10">
          <div className="space-y-6 flex flex-col items-center animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="inline-flex items-center space-x-3 px-6 py-2 bg-primary/5 border border-primary/20 rounded-full text-primary text-xs font-bold tracking-[0.3em] uppercase backdrop-blur-sm">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_12px_#0E4FAF]"></span>
              <span>The Scientific Frontier</span>
            </div>
            
            <div className="flex flex-col items-center space-y-2">
              <h2 className="text-2xl md:text-4xl font-display font-light text-gray-400 tracking-tight">
                Building Pakistan’s First
              </h2>
              <h1 className="font-display font-black text-6xl md:text-8xl lg:text-[10rem] leading-[0.8] tracking-tighter uppercase italic md:not-italic">
                <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">DeepTech</span><br />
                <span className="text-primary text-glow">Ecosystem</span>
              </h1>
            </div>
            
            <div className="max-w-4xl mx-auto space-y-6">
              <h3 className="text-xl md:text-2xl text-gray-300 font-medium leading-relaxed">
                Connecting researchers, startups, and investors to transform scientific ideas into scalable global businesses.
              </h3>
              
              <div className="flex items-center justify-center space-x-4">
                <div className="h-px w-12 bg-primary/30"></div>
                <p className="text-sm md:text-base text-primary font-black tracking-[0.4em] uppercase opacity-90">
                  Lab to Market • Research to Revenue
                </p>
                <div className="h-px w-12 bg-primary/30"></div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-8 w-full justify-center pt-6 items-center">
            <a href="https://chat.whatsapp.com/dummy-link" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button size="lg" className="group px-14 py-6 text-xl rounded-full bg-primary hover:bg-primary-light shadow-[0_15px_45px_rgba(14,79,175,0.6)] transition-all hover:-translate-y-1">
                Join the Community
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Button>
            </a>
            <Link to="/about" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="px-14 py-6 text-xl rounded-full border-primary/40 hover:border-primary text-white hover:bg-primary/5 hover:-translate-y-1 transition-all">
                The Vision
              </Button>
            </Link>
          </div>

          <div className="pt-24 grid grid-cols-2 md:grid-cols-4 gap-12 w-full max-w-5xl mx-auto border-t border-white/5 opacity-80">
            {[
              { val: "2026", label: "Global Summit" },
              { val: "100+", label: "IP Benchmarks" },
              { val: "500+", label: "Elite Members" },
              { val: "$10M+", label: "Market Pipeline" }
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <p className="text-3xl md:text-5xl font-black font-display text-white group-hover:text-primary transition-colors duration-500">{stat.val}</p>
                <p className="text-gray-500 uppercase text-[10px] tracking-[0.25em] font-bold mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔹 OUR VISION SECTION: Refined visual and professional layout */}
      <section className="py-40 bg-surface/80 relative overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 z-0 opacity-10">
          <DataStream className="w-full h-full" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-10 animate-in slide-in-from-left duration-1000">
              <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-lg text-primary text-xs font-black uppercase tracking-widest border border-primary/20">
                <Target className="w-5 h-5 mr-3" /> Our Vision
              </div>
              <h2 className="text-4xl md:text-7xl font-display font-black leading-tight tracking-tight">
                A Permanent Catalyst for <span className="text-primary text-glow">Scientific Wealth</span>
              </h2>
              <p className="text-xl text-gray-400 leading-relaxed font-light">
                Pakistan's universities are powerhouses of raw intelligence. Our vision is to ensure no breakthrough remains a dusty thesis. We are building the infrastructure that transforms laboratory successes into market-dominating industries.
              </p>
              <div className="space-y-8 pt-6">
                <div className="flex items-start space-x-5 group">
                  <div className="p-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-all duration-500 ring-1 ring-primary/20 group-hover:ring-primary/40">
                    <Rocket className="text-primary w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">Accelerated Commercialization</h4>
                    <p className="text-gray-500 text-lg">Reducing the time-to-market for deep science products from years to months through structured pipelines.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-5 group">
                  <div className="p-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-all duration-500 ring-1 ring-primary/20 group-hover:ring-primary/40">
                    <ShieldCheck className="text-primary w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">Intellectual Property Shield</h4>
                    <p className="text-gray-500 text-lg">Helping researchers protect and monetize their unique scientific contributions on a global scale.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative group flex justify-center lg:justify-end">
              <div className="absolute -inset-10 bg-primary/20 blur-[120px] opacity-40 group-hover:opacity-70 transition-opacity duration-1000"></div>
              <div className="relative glass-effect p-8 md:p-16 rounded-[60px] border-primary/30 aspect-square flex items-center justify-center w-full max-w-lg shadow-2xl overflow-hidden group-hover:border-primary/60 transition-colors duration-700">
                <div className="absolute inset-0 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity">
                  <TechCore className="w-full h-full scale-150" />
                </div>
                <DeepVisionGraphic className="w-full h-full relative z-10 scale-125 transition-transform duration-700 group-hover:scale-[1.35]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🔹 OUR TEAM SECTION: Vector-led presentation */}
      <section className="py-40 grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-24 animate-in slide-in-from-bottom duration-1000">
             <h2 className="text-4xl md:text-7xl font-display font-black uppercase tracking-tighter">The <span className="text-primary">DeepTech</span> Core</h2>
             <p className="text-gray-400 max-w-2xl mx-auto text-xl font-light">A diverse team of visionaries bridging the gap between complexity and commerce.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-16">
            {TEAM_MEMBERS.map((member, i) => (
              <div key={i} className="group relative flex flex-col items-center text-center p-14 glass-effect rounded-[40px] border-primary/5 hover:border-primary/40 transition-all duration-700 hover:-translate-y-4">
                <div className="mb-10 relative">
                   <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl group-hover:blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                   <div className="relative w-28 h-28 bg-dark border border-primary/30 rounded-full flex items-center justify-center group-hover:border-primary transition-all duration-500 shadow-xl">
                      {React.cloneElement(member.icon as React.ReactElement<any>, { className: "w-10 h-10 text-primary group-hover:scale-125 transition-transform duration-500" })}
                   </div>
                </div>
                <h3 className="text-3xl font-display font-black mb-2 text-white group-hover:text-primary transition-colors">{member.name}</h3>
                <p className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-6 opacity-70">{member.role}</p>
                <p className="text-gray-400 leading-relaxed text-lg font-light">{member.desc}</p>
                
                <div className="mt-10 opacity-0 group-hover:opacity-30 transition-opacity duration-500 scale-150">
                  <CircuitNode className="w-20 h-20" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔹 NEWS SECTION */}
      <section className="py-40 bg-dark relative overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-7xl font-display font-black uppercase tracking-tighter">DeepTech <span className="text-primary text-glow">Intelligence</span></h2>
              <p className="text-gray-400 max-w-xl text-xl font-light">
                Stay informed on the scientific breakthroughs shaping Pakistan's future.
              </p>
            </div>
            <a href="https://chat.whatsapp.com/dummy-link" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="rounded-full px-10 py-4 border-primary/30 hover:bg-primary/5">Join WhatsApp Hub</Button>
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {BLOG_POSTS.map((post) => (
              <article key={post.id} className="group glass-effect rounded-[40px] overflow-hidden hover:border-primary/50 transition-all duration-700 flex flex-col hover:shadow-2xl hover:shadow-primary/10">
                <div className="aspect-video bg-primary/5 flex items-center justify-center p-12 overflow-hidden relative border-b border-white/5">
                   <div className="absolute inset-0 opacity-10 scale-150 pointer-events-none">
                     <DataStream />
                   </div>
                   <div className="relative z-10 w-24 h-24 text-primary group-hover:scale-110 transition-transform duration-700 group-hover:text-primary-light">
                     {post.id === '1' ? <Beaker size={80} strokeWidth={1} /> : post.id === '2' ? <Zap size={80} strokeWidth={1} /> : <Globe size={80} strokeWidth={1} />}
                   </div>
                </div>
                <div className="p-10 space-y-6 flex-grow flex flex-col">
                  <div className="flex items-center space-x-4 text-[10px] font-black uppercase tracking-[0.3em] text-primary">
                    <span className="bg-primary/10 px-4 py-1.5 rounded-full border border-primary/20">{post.category}</span>
                  </div>
                  <h3 className="text-3xl font-display font-black leading-tight group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-gray-500 text-lg line-clamp-3 leading-relaxed font-light">{post.excerpt}</p>
                  <div className="pt-8 mt-auto border-t border-white/5 flex items-center justify-between text-[11px] text-gray-500 font-bold uppercase tracking-widest opacity-60">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-primary" />
                      {post.date}
                    </div>
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-2 text-primary" />
                      {post.author}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 🔹 FINAL CTA */}
      <section className="py-48 relative flex flex-col items-center text-center px-4 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] pointer-events-none scale-150">
           <TechCore />
        </div>
        <div className="relative z-10 space-y-10 animate-in fade-in zoom-in duration-1000">
          <h2 className="text-5xl md:text-9xl font-display font-black uppercase mb-8 tracking-tighter">Ready to <span className="text-primary text-glow">Disrupt?</span></h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl font-light">The largest gathering of Pakistani DeepTech minds is coming. Don't just watch the future—build it.</p>
          <a href="https://chat.whatsapp.com/dummy-link" target="_blank" rel="noopener noreferrer" className="block">
             <Button size="lg" className="rounded-full px-20 py-8 text-3xl font-black bg-primary hover:bg-primary-light shadow-[0_20px_60px_rgba(14,79,175,0.6)] hover:scale-105 transition-all">
               Join the Movement
             </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
