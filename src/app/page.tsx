import { ScrollyCanvas } from '@/components/ScrollyCanvas';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { Education } from '@/components/Education';

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen selection:bg-white/30 selection:text-white">
      <ScrollyCanvas />
      <Skills />
      <Projects />
      <Education />
      
      {/* Footer */}
      <footer className="bg-[#121212] text-neutral-400 py-12 text-center text-sm border-t border-white/5 flex flex-col items-center justify-center gap-2">
        <p>© {new Date().getFullYear()} Ananthu Raj. All rights reserved.</p>
        <div className="flex gap-4 mt-2">
          <a href="tel:0557075169" className="hover:text-white transition-colors">0557075169</a>
          <span>|</span>
          <a href="mailto:rajananthu260@gmail.com" className="hover:text-white transition-colors">rajananthu260@gmail.com</a>
          <span>|</span>
          <a href="https://www.linkedin.com/in/ananthuraj2000" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
      </footer>
    </main>
  );
}
