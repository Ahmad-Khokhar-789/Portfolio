import React from 'react';
import { motion } from 'framer-motion';
import ScrollStack, { ScrollStackItem } from './ScrollStack';

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  githubUrl: string;
  tech: string[];
  metrics: { label: string; value: string }[];
}

const projects: Project[] = [
  {
    number: '01',
    title: 'RAG-Based AI Chatbot',
    category: 'AI / CONVERSATIONAL PLATFORM',
    description:
      'Intelligent AI chatbot built with Retrieval-Augmented Generation (RAG) architecture for context-aware conversations. Leverages TypeScript for type-safe development and advanced NLP capabilities for accurate, real-time responses.',
    githubUrl: 'https://github.com/Ahmad-Khokhar-789/AI_Chatbot',
    tech: [
      'TypeScript',
      'RAG Architecture',
      'NLP',
      'AI/ML',
      'Conversational AI',
      'Real-time Processing',
    ],
    metrics: [
      { label: 'ARCHITECTURE', value: 'RAG (Retrieval-Augmented)' },
      { label: 'FRAMEWORK', value: 'TypeScript' },
      { label: 'CAPABILITY', value: 'Context-Aware AI' },
    ],
  },
  {
    number: '02',
    title: 'Law Firm Case Management System',
    category: 'LEGAL-TECH / FULL-STACK PLATFORM',
    description:
      'Modern full-stack web application for comprehensive law firm operations management. Features case tracking, invoice management with reminders, and secure document handling. Built with TypeScript, JavaScript, HTML/CSS, and Shell scripting. Currently in active development with private repository access.',
    githubUrl: '#',
    tech: [
      'TypeScript',
      'JavaScript',
      'HTML/CSS',
      'Shell',
      'Dockerfile',
      'Case Management',
      'Invoice System',
      'Document Security',
    ],
    metrics: [
      { label: 'STATUS', value: 'Working on it (Private)' },
      { label: 'STACK', value: 'Full-Stack TypeScript' },
      { label: 'FEATURES', value: 'Case & Invoice Mgmt' },
    ],
  },
  {
    number: '03',
    title: 'Blood Group Detector (ML Model)',
    category: 'MACHINE LEARNING / BIOMETRIC AI',
    description:
      'Innovative machine learning model that detects blood groups through fingerprint analysis. Built with Python, implementing advanced ML algorithms for biometric pattern recognition. Features a GUI interface for easy interaction and real-time predictions.',
    githubUrl: 'https://github.com/Ahmad-Khokhar-789/Blood_Group_Detector_By_Fingerprint_ML_Model',
    tech: [
      'Python',
      'Machine Learning',
      'Biometric Analysis',
      'Pattern Recognition',
      'GUI Development',
      'Data Processing',
    ],
    metrics: [
      { label: 'MODEL TYPE', value: 'ML Classification' },
      { label: 'INPUT', value: 'Fingerprint Biometrics' },
      { label: 'OUTPUT', value: 'Blood Group Detection' },
    ],
  },
  {
    number: '04',
    title: 'AI Resume Analyzer',
    category: 'AI / RECRUITMENT AUTOMATION',
    description:
      'Intelligent resume analysis system powered by OpenAI GPT-4o that ranks and evaluates candidates efficiently. Features multi-resume upload (PDF/DOCX), automatic ranking, job-requirement scoring, user authentication, admin dashboard, and Docker deployment support. Full-stack solution with FastAPI backend and React frontend.',
    githubUrl: 'https://github.com/Ahmad-Khokhar-789/Resume-Analyser',
    tech: [
      'React',
      'FastAPI',
      'Python',
      'OpenAI GPT-4o',
      'PostgreSQL',
      'Docker',
      'TailwindCSS',
      'JWT Auth',
    ],
    metrics: [
      { label: 'AI ENGINE', value: 'OpenAI GPT-4o' },
      { label: 'DEPLOYMENT', value: 'Docker Compose' },
      { label: 'ANALYSIS', value: 'Automated Ranking' },
    ],
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="work"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-20 pb-32 px-6 sm:px-12 lg:px-20"
    >
      {/* Studio Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 w-[36rem] h-[36rem] bg-[#D4AF37]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#8C6D4F]/5 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-5"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            02 / FEATURED WORK
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              SELECTED WORKS.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              ENGINEERED VALUE.
            </span>
          </h2>

          <p
            className="text-xs sm:text-sm font-light text-[#A8988B] max-w-sm mt-4 md:mt-0 leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Scroll down to unfold the system architecture cards. Each platform was built to solve complex operational challenges.
          </p>
        </motion.div>

        {/* Mobile: Simple Card List (No ScrollStack) */}
        <div className="block md:hidden space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="relative w-full rounded-2xl border border-[#8C6D4F]/50 bg-[#0E0C0A] p-6 shadow-[0_25px_70px_rgba(0,0,0,0.98)] group overflow-hidden transition-colors duration-500 hover:border-[#D4AF37]">
                
                {/* Top Gold Border Light Flare */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />

                {/* Corner Minimal L-Brackets */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />

                {/* Big Background Watermark Number */}
                <span
                  className="absolute -bottom-6 -right-3 text-8xl font-bold text-[#EAD8C7]/5 select-none pointer-events-none leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {project.number}
                </span>

                {/* Content */}
                <div className="space-y-6 relative z-10">
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <span className="text-xs font-mono font-bold text-[#D4AF37]">
                        {project.number} //
                      </span>
                      <span className="text-[10.5px] font-mono tracking-[0.25em] uppercase text-[#A8988B]">
                        {project.category}
                      </span>
                    </div>

                    <h3
                      className="text-4xl font-normal tracking-tight text-white mb-4 uppercase leading-[0.9]"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="text-xs font-light text-[#BDB0A4] leading-[1.85] tracking-wide mb-6"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[#8C6D4F]/25">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5]"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Metrics */}
                  <div className="space-y-3 pt-4">
                    <span className="text-[9.5px] font-mono tracking-[0.25em] uppercase text-[#8C6D4F] block mb-2">
                      // ARCHITECTURE METRICS
                    </span>
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-3.5 rounded-sm border border-[#8C6D4F]/25 bg-[#050403] flex items-center justify-between"
                      >
                        <span className="text-[10px] font-mono text-[#A8988B]">
                          {m.label}
                        </span>
                        <span className="text-[11px] font-mono font-medium text-[#F7E7C4]">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Button */}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center space-x-3 px-6 py-3.5 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 w-full ${project.githubUrl === '#' ? 'cursor-not-allowed opacity-60' : ''}`}
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                    onClick={(e) => {
                      if (project.githubUrl === '#') {
                        e.preventDefault();
                      }
                    }}
                  >
                    <span>{project.githubUrl === '#' ? 'WORKING ON IT' : 'VIEW ON GITHUB'}</span>
                    <span className="text-xs">{project.githubUrl === '#' ? 'PRIVATE' : '↗'}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Desktop: ScrollStack Animation */}
        <div className="hidden md:block">
<ScrollStack
  itemDistance={50}
  itemScale={0.015}
  itemStackDistance={40}
  stackPosition="30%"
  scaleEndPosition="12%"
  baseScale={0.94}
  useWindowScroll={true}
>
          {projects.map((project) => (
            <ScrollStackItem key={project.title}>
              <div className="relative w-full min-h-[500px] md:min-h-[400px] rounded-2xl border border-[#8C6D4F]/50 bg-[#0E0C0A] p-6 sm:p-8 md:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.98)] group overflow-hidden transition-colors duration-500 hover:border-[#D4AF37]">
                
                {/* Top Gold Border Light Flare */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />

                {/* Corner Minimal L-Brackets */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />

                {/* Big Background Watermark Number */}
                <span
                  className="absolute -bottom-6 -right-3 text-8xl sm:text-9xl font-bold text-[#EAD8C7]/5 select-none pointer-events-none leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {project.number}
                </span>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                  
                  {/* Left Column (7 Cols) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-xs font-mono font-bold text-[#D4AF37]">
                          {project.number} //
                        </span>
                        <span className="text-[10.5px] font-mono tracking-[0.25em] uppercase text-[#A8988B]">
                          {project.category}
                        </span>
                      </div>

                      <h3
                        className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4 group-hover:text-[#F7E7C4] transition-colors uppercase leading-[0.9]"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="text-xs sm:text-sm md:text-[14px] font-light text-[#BDB0A4] leading-[1.85] tracking-wide mb-8 max-w-2xl"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-6 border-t border-[#8C6D4F]/25">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5] group-hover:border-[#D4AF37]/50 transition-all duration-300"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column (5 Cols) */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 lg:pl-6 lg:border-l lg:border-[#8C6D4F]/25">
                    <div className="space-y-3">
                      <span className="text-[9.5px] font-mono tracking-[0.25em] uppercase text-[#8C6D4F] block mb-2">
                        // ARCHITECTURE METRICS
                      </span>
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3.5 rounded-sm border border-[#8C6D4F]/25 bg-[#050403] flex items-center justify-between"
                        >
                          <span className="text-[10px] font-mono text-[#A8988B]">
                            {m.label}
                          </span>
                          <span className="text-[11px] font-mono font-medium text-[#F7E7C4]">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center space-x-3 px-6 py-3.5 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.1)] ${project.githubUrl === '#' ? 'cursor-not-allowed opacity-60' : ''}`}
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                      onClick={(e) => {
                        if (project.githubUrl === '#') {
                          e.preventDefault();
                        }
                      }}
                    >
                      <span>{project.githubUrl === '#' ? 'WORKING ON IT' : 'VIEW ON GITHUB'}</span>
                      <span className="text-xs">{project.githubUrl === '#' ? 'PRIVATE' : '↗'}</span>
                    </a>
                  </div>

                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;