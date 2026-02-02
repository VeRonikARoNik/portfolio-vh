import React, { useState } from 'react';
import { ExternalLink, Github, Database, Cpu, Brain, Globe, Layers } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  githubLink: string | null;
  liveLink: string | null;
  featured?: boolean;
}

const projectsData: Project[] = [
  {
    id: 1,
    title: 'Oversampling Techniques Research',
    description: 'Scientific comparison of oversampling techniques for network attack detection. Published and presented at PPRAI 2025 conference.',
    image: '/images/research-paper.png',
    technologies: ['Python', 'Scikit-learn', 'SMOTE', 'GAN', 'XGBoost'],
    category: 'data-science',
    githubLink: 'https://github.com/VeRonikARoNik/A-comparison-of-selected-oversampling-techniques-for-problem-of-detecting-network-attacks',
    liveLink: null,
    featured: true
  },
  {
    id: 2,
    title: 'AI & ML Projects',
    description: 'Collection of machine learning projects including computer vision, predictive models, and classification algorithms.',
    image: '/images/ai-projects.png',
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'Pandas'],
    category: 'machine-learning',
    githubLink: 'https://github.com/VeRonikARoNik/ai_projects',
    liveLink: null,
    featured: true
  },
  {
    id: 3,
    title: 'Raspberry Universum',
    description: 'AI-powered robotics platform built on Raspberry Pi 5 with Sony IMX500 sensor for edge computing and computer vision.',
    image: '/images/raspberry-universum.png',
    technologies: ['Raspberry Pi 5', 'Python', 'IMX500', 'Edge AI'],
    category: 'embedded',
    githubLink: 'https://github.com/VeRonikARoNik/rapberry_universum',
    liveLink: null,
    featured: true
  },
  {
    id: 4,
    title: 'CAD Training Projects',
    description: 'Mechanical CAD design exercises modeled in Onshape, inspired by aerospace engineering challenges.',
    image: '/images/cad-projects.png',
    technologies: ['Onshape', 'CAD', '3D Modeling'],
    category: '3d',
    githubLink: 'https://github.com/VeRonikARoNik/cad-training-projects',
    liveLink: null
  },
  {
    id: 5,
    title: 'Portfolio Website',
    description: 'This portfolio — built with React, TypeScript, and TailwindCSS. Deployed on Vercel with elegant design.',
    image: '/images/veronika-poster.jpg',
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'Vite'],
    category: 'web',
    githubLink: 'https://github.com/VeRonikARoNik/portfolio',
    liveLink: 'https://veronika-portfolio.vercel.app'
  }
];

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Projects', icon: <Layers size={16} /> },
    { id: 'data-science', label: 'Data Science', icon: <Database size={16} /> },
    { id: 'machine-learning', label: 'Machine Learning', icon: <Brain size={16} /> },
    { id: 'web', label: 'Web Dev', icon: <Globe size={16} /> },
    { id: 'embedded', label: 'Embedded', icon: <Cpu size={16} /> },
  ];

  const filteredProjects = activeCategory === 'all'
    ? projectsData
    : projectsData.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-[#F7F3EE] dark:bg-[#111116] transition-colors duration-500">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-[#1a1a2e] dark:text-cream">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-[#1a1a2e]/60 dark:text-cream/60 max-w-2xl mx-auto">
            Full-stack applications, data science research, and embedded systems
          </p>
        </div>

        {/* Category filters */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center gap-2 p-2 bg-white/60 dark:bg-white/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-2xl">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 font-medium text-sm ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-gold to-[#b8962d] text-white shadow-lg shadow-gold/20'
                    : 'text-[#1a1a2e]/60 dark:text-cream/60 hover:text-gold hover:bg-gold/5'
                }`}
              >
                {category.icon}
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(project => (
            <div 
              key={project.id} 
              className={`group bg-white dark:bg-white/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-2xl overflow-hidden hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5 transition-all duration-300 ${
                project.featured ? 'ring-1 ring-gold/20' : ''
              }`}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#111116] to-transparent"></div>
                {project.featured && (
                  <span className="absolute top-3 right-3 px-3 py-1 bg-gold/90 text-white text-xs font-medium rounded-full">
                    Featured
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-[#1a1a2e] dark:text-cream mb-2 group-hover:text-gold transition-colors">
                  {project.title}
                </h3>
                <p className="text-[#1a1a2e]/60 dark:text-cream/50 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 4).map((tech, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-[#1a1a2e]/5 dark:bg-cream/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-lg text-xs text-[#1a1a2e]/60 dark:text-cream/60">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  {project.githubLink && (
                    <a 
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-[#1a1a2e]/5 dark:bg-cream/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-xl text-sm text-[#1a1a2e]/70 dark:text-cream/70 hover:border-gold/30 hover:text-gold transition-all"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  )}
                  {project.liveLink && (
                    <a 
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/20 rounded-xl text-sm text-gold hover:bg-gold/20 transition-all"
                    >
                      <ExternalLink size={16} />
                      Live
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-12">
          <a 
            href="https://github.com/VeRonikARoNik"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gold to-[#b8962d] text-white font-semibold rounded-xl shadow-lg shadow-gold/20 hover:shadow-gold/40 hover:scale-105 transition-all"
          >
            <Github size={20} />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
