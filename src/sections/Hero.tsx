import React from 'react';
import { ArrowDown, Github, Linkedin, Mail, Code, Database, Server } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center pt-16 pb-8 px-4 md:pt-24 md:pb-16 bg-[#FDFAF6] dark:bg-[#0e0e12] transition-colors duration-500"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
          <div className="lg:col-span-3 space-y-6">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 dark:bg-gold/5 border border-gold/20 rounded-full">
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse"></span>
              <span className="text-gold text-sm font-medium">Available for opportunities</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="block text-[#1a1a2e]/80 dark:text-cream/80 font-sans">Hi, I'm</span>
              <span className="font-serif text-[#1a1a2e] dark:text-cream">Veronika Hordieieva</span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-serif text-gold">
              Full-Stack Developer & Data Engineer
            </h2>
            
            <p className="text-lg max-w-xl leading-relaxed text-[#1a1a2e]/70 dark:text-cream/60">
              MSc in Data Analysis · Ex-Boeing 777 Program · Building scalable web applications and data-driven solutions with Python, Java, SQL & modern frontend technologies.
            </p>

            {/* Tech stack badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {['Python', 'Java', 'React', 'SQL', 'TypeScript', 'Node.js'].map((tech) => (
                <span key={tech} className="px-3 py-1.5 bg-[#1a1a2e]/5 dark:bg-cream/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-full text-sm text-[#1a1a2e]/70 dark:text-cream/70 hover:border-gold/50 hover:text-gold transition-all cursor-default">
                  {tech}
                </span>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={scrollToProjects}
                className="px-8 py-4 bg-gradient-to-r from-gold to-[#b8962d] text-white font-semibold rounded-xl shadow-lg shadow-gold/20 hover:shadow-gold/40 hover:scale-105 transition-all flex items-center gap-2"
              >
                View Projects
                <ArrowDown size={18} />
              </button>
              
              <a 
                href="#contact" 
                className="px-8 py-4 border border-[#1a1a2e]/20 dark:border-cream/20 text-[#1a1a2e] dark:text-cream hover:border-gold hover:text-gold font-semibold rounded-xl transition-all"
              >
                Get in Touch
              </a>
            </div>
            
            <div className="flex gap-3 pt-4">
              <a 
                href="https://github.com/VeRonikARoNik" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-[#1a1a2e]/5 dark:bg-cream/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-xl hover:bg-gold/10 hover:border-gold/30 transition-all"
                aria-label="GitHub"
              >
                <Github size={20} className="text-[#1a1a2e]/60 dark:text-cream/60" />
              </a>
              <a 
                href="https://www.linkedin.com/in/veronika-hordieieva-a514b6296/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-[#1a1a2e]/5 dark:bg-cream/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-xl hover:bg-gold/10 hover:border-gold/30 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} className="text-[#1a1a2e]/60 dark:text-cream/60" />
              </a>
              <a 
                href="mailto:vhordieieva@gmail.com" 
                className="p-3 bg-[#1a1a2e]/5 dark:bg-cream/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-xl hover:bg-gold/10 hover:border-gold/30 transition-all"
                aria-label="Email"
              >
                <Mail size={20} className="text-[#1a1a2e]/60 dark:text-cream/60" />
              </a>
            </div>
          </div>
          
          <div className="lg:col-span-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Gold glow */}
              <div className="absolute inset-0 bg-gold/20 dark:bg-gold/10 rounded-full blur-3xl"></div>
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-gold/30 shadow-2xl shadow-gold/10">
                <img 
                  src="/images/veronika-letters.jpg" 
                  alt="Veronika Hordieieva" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 p-3 bg-white dark:bg-[#1a1a2e] border border-gold/20 rounded-xl shadow-lg">
                <Code size={22} className="text-gold" />
              </div>
              <div className="absolute -bottom-4 -left-4 p-3 bg-white dark:bg-[#1a1a2e] border border-gold/20 rounded-xl shadow-lg">
                <Database size={22} className="text-gold" />
              </div>
              <div className="absolute top-1/2 -right-8 p-3 bg-white dark:bg-[#1a1a2e] border border-gold/20 rounded-xl shadow-lg">
                <Server size={22} className="text-gold" />
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block animate-bounce">
          <button 
            onClick={scrollToProjects}
            className="p-2 rounded-full border border-gold/30 text-gold/60 hover:text-gold hover:border-gold transition-all"
            aria-label="Scroll down"
          >
            <ArrowDown size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
