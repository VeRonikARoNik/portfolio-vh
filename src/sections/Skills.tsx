import React from 'react';
import { Code, Database, Server, Brain, Terminal, Globe } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: <Code size={22} />,
    items: [
      { name: 'React', level: 85 },
      { name: 'TypeScript', level: 80 },
      { name: 'TailwindCSS', level: 90 },
      { name: 'HTML/CSS', level: 95 },
      { name: 'JavaScript', level: 85 },
    ]
  },
  {
    title: 'Backend',
    icon: <Server size={22} />,
    items: [
      { name: 'Python', level: 90 },
      { name: 'Java', level: 80 },
      { name: 'Node.js', level: 70 },
      { name: 'PHP', level: 75 },
      { name: 'REST APIs', level: 85 },
    ]
  },
  {
    title: 'Database',
    icon: <Database size={22} />,
    items: [
      { name: 'SQL/MySQL', level: 90 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'Database Design', level: 85 },
      { name: 'Data Modeling', level: 80 },
    ]
  },
  {
    title: 'Data & AI',
    icon: <Brain size={22} />,
    items: [
      { name: 'Pandas', level: 90 },
      { name: 'NumPy', level: 85 },
      { name: 'Scikit-learn', level: 80 },
      { name: 'TensorFlow', level: 70 },
      { name: 'Data Visualization', level: 85 },
    ]
  },
  {
    title: 'DevOps & Tools',
    icon: <Terminal size={22} />,
    items: [
      { name: 'Git/GitHub', level: 90 },
      { name: 'Linux', level: 85 },
      { name: 'Docker', level: 65 },
      { name: 'Vercel', level: 80 },
    ]
  },
  {
    title: 'Languages',
    icon: <Globe size={22} />,
    items: [
      { name: 'English (C1)', level: 90 },
      { name: 'Polish (Fluent)', level: 95 },
      { name: 'Ukrainian (Native)', level: 100 },
    ]
  },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-[#FDFAF6] dark:bg-[#0e0e12] transition-colors duration-500">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-[#1a1a2e] dark:text-cream">
            Tech Stack
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-[#1a1a2e]/60 dark:text-cream/60 max-w-2xl mx-auto">
            Full-stack development skills with a focus on data engineering and modern web technologies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white dark:bg-white/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-2xl p-6 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-gold/10 rounded-xl text-gold">
                  {category.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-[#1a1a2e] dark:text-cream">{category.title}</h3>
              </div>
              
              <div className="space-y-4">
                {category.items.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-[#1a1a2e]/70 dark:text-cream/70 text-sm">{skill.name}</span>
                      <span className="text-[#1a1a2e]/40 dark:text-cream/40 text-sm">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-[#1a1a2e]/5 dark:bg-cream/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-gold to-[#b8962d] rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
