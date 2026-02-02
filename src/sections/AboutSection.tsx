import React from 'react';
import { Briefcase, GraduationCap, Award, MapPin } from 'lucide-react';

const experience = [
  {
    title: 'Production Engineering Intern',
    company: 'Boeing Poland',
    period: 'Jul – Sep 2024',
    description: '777 Program · Enterprise data systems (CAPP, PDM, CATIA) · Aerospace quality standards'
  },
  {
    title: 'Research & Teaching Assistant',
    company: 'Gdynia Maritime University',
    period: 'Nov 2023 – Present',
    description: 'Full-stack development · SQL databases · Python & Java applications · AI/ML courses'
  }
];

const education = [
  {
    degree: 'MSc Teleinformatics Systems',
    school: 'Gdynia Maritime University',
    period: '2023 – 2024',
    focus: 'Data Analysis & Processing'
  },
  {
    degree: 'BEng Electronics & Telecommunications',
    school: 'Gdynia Maritime University',
    period: '2019 – 2023',
    focus: 'Teleinformatics Systems'
  }
];

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#F7F3EE] dark:bg-[#111116] transition-colors duration-500">
      <div className="container mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-[#1a1a2e] dark:text-cream">
            About Me
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-[#1a1a2e]/60 dark:text-cream/60 max-w-2xl mx-auto">
            Full-Stack Developer with aerospace industry experience and a passion for building data-driven solutions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Photo and intro */}
          <div className="space-y-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gold/15 dark:bg-gold/10 rounded-2xl blur-2xl"></div>
              <img
                src="/images/veronika-poster.jpg"
                alt="Veronika Hordieieva"
                className="relative rounded-2xl shadow-2xl shadow-gold/10 w-full max-w-md mx-auto object-cover border border-gold/20"
              />
            </div>
            
            <div className="bg-white dark:bg-white/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-2xl p-6 space-y-4">
              <p className="text-[#1a1a2e]/80 dark:text-cream/80 leading-relaxed">
                I'm a full-stack developer combining <span className="text-gold font-medium">technical precision</span> with 
                <span className="text-gold font-medium"> data engineering expertise</span>. With hands-on experience at Boeing 
                and a Master's in Data Analysis, I build scalable applications that turn complex data into actionable insights.
              </p>
              <div className="flex items-center gap-2 text-[#1a1a2e]/50 dark:text-cream/50">
                <MapPin size={18} className="text-gold" />
                <span>Poland · Open to remote work</span>
              </div>
            </div>
          </div>

          {/* Right: Experience & Education */}
          <div className="space-y-8">
            {/* Experience */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-gold/10 rounded-xl">
                  <Briefcase className="text-gold" size={22} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#1a1a2e] dark:text-cream">Experience</h3>
              </div>
              <div className="space-y-4">
                {experience.map((exp, index) => (
                  <div key={index} className="bg-white dark:bg-white/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-xl p-5 hover:border-gold/30 transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-[#1a1a2e] dark:text-cream">{exp.title}</h4>
                      <span className="text-sm text-[#1a1a2e]/40 dark:text-cream/40">{exp.period}</span>
                    </div>
                    <p className="text-gold text-sm mb-2">{exp.company}</p>
                    <p className="text-[#1a1a2e]/60 dark:text-cream/50 text-sm">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-gold/10 rounded-xl">
                  <GraduationCap className="text-gold" size={22} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#1a1a2e] dark:text-cream">Education</h3>
              </div>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div key={index} className="bg-white dark:bg-white/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-xl p-5 hover:border-gold/30 transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-[#1a1a2e] dark:text-cream">{edu.degree}</h4>
                      <span className="text-sm text-[#1a1a2e]/40 dark:text-cream/40">{edu.period}</span>
                    </div>
                    <p className="text-gold text-sm mb-1">{edu.school}</p>
                    <p className="text-[#1a1a2e]/60 dark:text-cream/50 text-sm">Focus: {edu.focus}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-gold/10 rounded-xl">
                  <Award className="text-gold" size={22} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#1a1a2e] dark:text-cream">Certifications</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Boeing Cybersecurity', 'CATIA Basics', 'Manufacturing Engineering'].map((cert) => (
                  <span key={cert} className="px-4 py-2 bg-gold/10 border border-gold/20 rounded-full text-gold text-sm font-medium">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
