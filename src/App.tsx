/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Instagram, 
  Terminal, 
  Code2, 
  Cpu, 
  ShieldCheck, 
  FileText, 
  Mail, 
  Laptop,
  Zap
} from 'lucide-react';

const TYPING_ROLES = ["Machine Learning", "Cyber Security"];

const TypingEffect = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = TYPING_ROLES[roleIndex];
    const typeSpeed = isDeleting ? 50 : 150;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText === currentRole) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
        }
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <span className="text-brand-medium inline-block min-w-[200px]">
      {displayText}
      <span className="animate-pulse ml-1 opacity-75">|</span>
    </span>
  );
};

const ExperienceItem = ({ year, title, subtitle, description }: { year: string, title: string, subtitle: string, description?: string }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="relative pl-8 pb-12 border-l-2 border-brand-light last:border-0 last:pb-0"
  >
    <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-brand-medium" />
    <span className="text-sm font-bold text-brand-medium mb-1 block">{year}</span>
    <h3 className="text-xl font-bold text-brand-dark">{title}</h3>
    <p className="text-brand-medium/80 mb-2">{subtitle}</p>
    {description && <p className="text-sm text-brand-dark/70 leading-relaxed">{description}</p>}
  </motion.div>
);

const TechCard = ({ iconPath: Icon, title, items }: { iconPath: any, title: string, items: string[] }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass p-6 rounded-2xl"
  >
    <div className="flex items-center gap-3 mb-4 text-brand-medium">
      <Icon size={24} />
      <h3 className="font-bold text-lg">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="px-3 py-1 bg-brand-dark/5 text-xs font-semibold rounded-full border border-brand-dark/10">
          {item}
        </span>
      ))}
    </div>
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-brand-light selection:text-brand-dark flex flex-col p-8 max-w-[1280px] mx-auto">
      {/* Background Decoration: Subtle Code Snippets */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10 select-none overflow-hidden">
        <div className="absolute top-10 right-[-50px] opacity-20 rotate-12">
          <pre className="text-xs">
            {`while (learning) {\n  status = "hacking";\n  if (found_bug) fix();\n}\n\nclass DataModel(Model):\n  def predict(self, input):\n    return self.weight * input + bias`}
          </pre>
        </div>
        <div className="absolute bottom-10 left-10 opacity-20">
          <p className="text-4xl font-bold font-mono">nabil@kali:~$ _</p>
        </div>
      </div>

      {/* Header / Navigation */}
      <header className="relative z-10 flex justify-between items-center mb-12 border-b border-brand-medium/30 pb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-brand-dark rounded-sm flex items-center justify-center text-brand-bg font-bold text-xl">B</div>
          <span className="font-extrabold tracking-tighter uppercase text-brand-dark">Bill.dev</span>
        </div>
        <nav className="flex space-x-8 text-xs font-bold uppercase tracking-widest">
          {['Home', 'Stack', 'Experience', 'Projects'].map((item, i) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="hover:text-brand-medium transition-colors cursor-pointer flex items-center gap-2 group"
            >
              <span className="text-brand-medium opacity-50 group-hover:opacity-100">0{i + 1}.</span> {item}
            </a>
          ))}
        </nav>
      </header>

      {/* Main Grid Layout */}
      <main className="relative z-10 grid grid-cols-12 gap-8 flex-grow">
        
        {/* Left Column: Hero & About */}
        <div className="col-span-12 lg:col-span-4 flex flex-col space-y-8">
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-8 rounded-xl"
          >
            <h1 className="text-4xl font-extrabold leading-none mb-4 text-brand-dark">
              Muhammad <br />
              Nabil <span className="text-brand-medium">‘Ariq</span>
            </h1>
            <p className="text-[10px] text-brand-medium font-bold mb-6 uppercase tracking-[0.2em] border-b border-brand-medium/10 pb-4 inline-block">
              Informatics Student | Cyber Security Enthusiast
            </p>
            
            <div className="text-sm mb-8 font-mono">
              <span className="opacity-60 block mb-1">Specializing in:</span>
              <div className="inline-block px-3 py-1 bg-brand-light text-brand-dark font-bold rounded-sm">
                <TypingEffect />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <motion.a 
                href="/cv.pdf"
                download="Muhammad_Nabil_Ariq_CV.pdf"
                whileHover={{ scale: 1.02, backgroundColor: '#7AAACE' }}
                whileTap={{ scale: 0.98 }}
                className="bg-brand-dark text-white text-[10px] px-6 py-3 uppercase font-extrabold transition-colors rounded-sm tracking-widest flex items-center justify-center gap-2"
              >
                <FileText size={14} /> Download CV
              </motion.a>
              <motion.button 
                whileHover={{ scale: 1.02, backgroundColor: '#F7F8F0' }}
                whileTap={{ scale: 0.98 }}
                className="border border-brand-dark text-brand-dark text-[10px] px-6 py-3 uppercase font-extrabold transition-colors rounded-sm tracking-widest flex items-center justify-center gap-2"
                onClick={() => window.location.href = 'mailto:m.nabilariq@gmail.com?subject=Inquiry from Portfolio'}
              >
                <Mail size={14} /> Contact Me
              </motion.button>
            </div>
          </motion.section>

          <motion.section 
            id="about"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex-grow bg-brand-dark text-brand-bg p-8 rounded-xl shadow-xl shadow-brand-dark/20"
          >
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-6 opacity-40">01. About Me</h3>
            <div className="text-sm leading-relaxed space-y-4 font-normal">
              <p>
                Currently a 2nd-semester student at <span className="text-brand-light underline font-bold">UNISNU Jepara</span>. 
              </p>
              <p>
                Deeply passionate about bridging the gap between <span className="italic text-brand-light">Mobile App Development</span> and <span className="italic text-brand-light">Core AI Systems</span>.
              </p>
              <p className="opacity-80">
                Always hunting for vulnerabilities and efficient algorithms. I believe security is the foundation of innovation.
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-white/5 opacity-20">
              <Laptop size={40} />
            </div>
          </motion.section>
        </div>

        {/* Right Column: Tech Stack & Experience & Projects */}
        <div className="col-span-12 lg:col-span-8 flex flex-col space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Tech Stack */}
            <motion.section 
              id="stack"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass border border-brand-medium/20 p-8 rounded-xl"
            >
              <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-medium mb-8">System.TechStack</h3>
              <div className="space-y-8">
                <div>
                  <p className="text-[10px] uppercase font-bold opacity-40 mb-3 flex items-center gap-2">
                    <Code2 size={12} /> Languages
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Python', 'Dart', 'SQL', 'C++'].map(lang => (
                      <span key={lang} className="px-3 py-1.5 bg-white border border-brand-light text-[11px] font-bold rounded-sm">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold opacity-40 mb-3 flex items-center gap-2">
                    <Terminal size={12} /> Tools
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['GDB', 'Linux CLI', 'Burp Suite', 'Git'].map(tool => (
                      <span key={tool} className="px-3 py-1.5 bg-brand-dark text-white text-[11px] font-bold rounded-sm">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Experience & Activities */}
            <motion.section 
              id="experience"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="glass border border-brand-medium/20 p-8 rounded-xl"
            >
              <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-medium mb-8">Activity_Log</h3>
              <ul className="text-[11px] space-y-4 font-bold">
                {[
                  { title: "Head of Committee, National IT Seminar", year: "2026" },
                  { title: "LKS Cyber Security Provincial Competitor", year: "2025" },
                  { title: "GDG Build With AI 2026 Participant", year: "2026" },
                  { title: "Dicoding Machine Learning Graduate", year: "2026" }
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start group">
                    <span className="text-brand-light mr-3 group-hover:text-brand-medium transition-colors shrink-0">[+]</span>
                    <div className="flex justify-between w-full">
                       <span className="text-brand-dark leading-tight">{item.title}</span>
                       <span className="text-[9px] opacity-40 ml-2">{item.year}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-brand-dark/5">
                 <ShieldCheck size={24} className="text-brand-medium opacity-20" />
              </div>
            </motion.section>
          </div>

          {/* Projects Section */}
          <section id="projects" className="flex-grow flex flex-col pt-4">
            <div className="flex justify-between items-center mb-6 px-2">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-dark">Featured_Projects</h3>
              <span className="text-[10px] text-brand-medium font-bold opacity-60">Showing 03 of 03</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-grow">
              {[
                "Project Workflow Generator",
                "AI Driven Vulnerability Scanner",
                "Mobile Forensic Analysis Tool"
              ].map((name, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.02, borderColor: '#7AAACE' }}
                  className="border-2 border-dashed border-brand-medium/30 rounded-2xl flex flex-col items-center justify-center p-8 text-center group transition-all h-[240px] relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-brand-medium/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-12 h-12 mb-4 opacity-20 group-hover:opacity-100 transition-opacity text-brand-dark relative z-10">
                    {i === 0 && <Zap size={48} strokeWidth={1} />}
                    {i === 1 && <ShieldCheck size={48} strokeWidth={1} />}
                    {i === 2 && <Laptop size={48} strokeWidth={1} />}
                  </div>
                  <p className="text-[9px] font-bold uppercase tracking-widest opacity-40 relative z-10 mb-2">
                    {i === 0 ? "Completed Project" : "Under Development"}
                  </p>
                  <h4 className="text-xs font-bold italic text-brand-medium leading-relaxed px-2 relative z-10">{name}</h4>
                  <div className="mt-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity relative z-10">
                     <div className="w-1 h-1 bg-brand-medium rounded-full animate-bounce" />
                     <div className="w-1 h-1 bg-brand-medium rounded-full animate-bounce [animation-delay:0.2s]" />
                     <div className="w-1 h-1 bg-brand-medium rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-12 flex flex-col sm:flex-row justify-between items-center gap-6 text-[10px] border-t border-brand-medium/30 pt-8 pb-4">
        <div className="opacity-60 font-bold uppercase tracking-widest text-center sm:text-left">
          &copy; 2026 Muhammad Nabil ‘Ariq <span className="mx-2">|</span> Informatics Student @ UNISNU
        </div>
        <div className="flex space-x-8 font-extrabold tracking-widest uppercase">
          <a href="https://github.com/NabilAriq" target="_blank" rel="noopener noreferrer" className="hover:text-brand-light transition-colors group flex items-center gap-1">
            <Github size={14} className="opacity-40 group-hover:opacity-100" /> GITHUB
          </a>
          <a href="https://www.instagram.com/m.nabil_ariq?igsh=ZnNpNWMwMDU3azJm" target="_blank" rel="noopener noreferrer" className="hover:text-brand-light transition-colors group flex items-center gap-1">
            <Instagram size={14} className="opacity-40 group-hover:opacity-100" /> INSTAGRAM
          </a>
          <a href="mailto:m.nabilariq@gmail.com" className="hover:text-brand-light transition-colors group flex items-center gap-1">
            <Mail size={14} className="opacity-40 group-hover:opacity-100" /> EMAIL
          </a>
        </div>
      </footer>
    </div>
  );
}
