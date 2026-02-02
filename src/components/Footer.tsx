import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F7F3EE] dark:bg-[#111116] py-12 border-t border-[#1a1a2e]/10 dark:border-cream/10 transition-colors duration-500">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-gold to-[#b8962d] rounded-xl flex items-center justify-center font-serif font-bold text-white text-lg shadow-lg shadow-gold/20">
              V
            </div>
            <div>
              <p className="font-serif font-semibold text-[#1a1a2e] dark:text-cream">Veronika Hordieieva</p>
              <p className="text-sm text-[#1a1a2e]/50 dark:text-cream/50">Full-Stack Developer & Data Engineer</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a 
              href="https://github.com/VeRonikARoNik" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-[#1a1a2e]/5 dark:bg-cream/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-xl hover:bg-gold/10 hover:border-gold/30 transition-all"
              aria-label="GitHub"
            >
              <Github size={18} className="text-[#1a1a2e]/50 dark:text-cream/50" />
            </a>
            <a 
              href="https://www.linkedin.com/in/veronika-hordieieva-a514b6296/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-[#1a1a2e]/5 dark:bg-cream/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-xl hover:bg-gold/10 hover:border-gold/30 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} className="text-[#1a1a2e]/50 dark:text-cream/50" />
            </a>
            <a 
              href="mailto:vhordieieva@gmail.com" 
              className="p-3 bg-[#1a1a2e]/5 dark:bg-cream/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-xl hover:bg-gold/10 hover:border-gold/30 transition-all"
              aria-label="Email"
            >
              <Mail size={18} className="text-[#1a1a2e]/50 dark:text-cream/50" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#1a1a2e]/5 dark:border-cream/5 text-center">
          <p className="text-sm text-[#1a1a2e]/40 dark:text-cream/40">
            © {currentYear} Veronika Hordieieva. Built with React & TypeScript.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
