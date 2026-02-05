
import React from 'react';
import { Target, Lightbulb, Users, Globe } from 'lucide-react';
import { TechCore, DNAAnimation } from '../components/AnimatedTech';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Our Mission</span>
          <h1 className="text-5xl md:text-7xl font-display font-extrabold mt-4 mb-8 leading-tight">
            Engineering the <span className="text-primary">Future</span> of Pakistan.
          </h1>
          <p className="text-2xl text-gray-400 max-w-4xl leading-relaxed">
            Pakistan is full of brilliant scientists and researchers whose work never leaves the library. 
            We are here to ensure that groundbreaking science moves beyond the lab and into the 
            multi-million dollar market.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-8">
            <div className="glass-effect p-8 rounded-2xl border-l-4 border-primary">
              <h3 className="text-2xl font-display font-bold mb-4 flex items-center">
                <Target className="w-6 h-6 text-primary mr-3" />
                The "WHY"
              </h3>
              <p className="text-gray-400 leading-relaxed">
                We are accelerating the DeepTech Movement in Pakistan. This Summit is not just a seminar; it is a catalyst to turn theses, and ideas into "ten-figure businesses." We are moving beyond software and code, and into the world of atoms, innovation, and deep tech.
              </p>
            </div>
            
            <div className="glass-effect p-8 rounded-2xl border-l-4 border-primary">
              <h3 className="text-2xl font-display font-bold mb-4 flex items-center">
                <Lightbulb className="w-6 h-6 text-primary mr-3" />
                The Vision
              </h3>
              <p className="text-gray-400 leading-relaxed">
                When the lights go down at the end of the Summit, we want every attendee to feel supported. 
                Investors will find their next big bet, and students will find their path to CEO.
              </p>
            </div>
          </div>
          
          <div className="relative aspect-square flex items-center justify-center bg-primary/5 rounded-3xl border border-primary/20 p-12 overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <TechCore />
            </div>
            <div className="relative z-10 w-full h-full max-w-[200px]">
              <DNAAnimation className="w-full h-full" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <Users />, label: "Community", desc: "Building the first-ever DeepTech Hub in Pakistan." },
            { icon: <Globe />, label: "Global Impact", desc: "Connecting local talent with international markets." },
            { icon: <Target />, label: "Precision", desc: "Focusing on atoms, hardware, and deep science." },
            { icon: <Target />, label: "Scale", desc: "Transforming startups into multi-million dollar entities." },
          ].map((stat, i) => (
            <div key={i} className="text-center p-8 bg-surface rounded-2xl border border-white/5 hover:border-primary/40 transition-all">
              <div className="text-primary mb-4 flex justify-center">{React.cloneElement(stat.icon as React.ReactElement<any>, { className: "w-10 h-10" })}</div>
              <h4 className="font-display font-bold text-xl mb-2">{stat.label}</h4>
              <p className="text-gray-500 text-sm">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
