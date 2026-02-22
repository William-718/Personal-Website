import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import { Mail, Github, Linkedin } from 'lucide-react';

export const Contact = () => {
  const { t } = useI18n();

  return (
    <section id="contact" className="py-24 px-6 bg-black text-white">
      <div className="max-w-5xl mx-auto text-center">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            <span className="text-blue-500 mr-4">07</span>
            {t.contact.title}
          </h2>
        </div>
        
        <a 
          href="mailto:williamchen0718@163.com"
          className="text-3xl md:text-6xl font-bold tracking-tighter hover:text-neutral-400 transition-colors break-all"
        >
          williamchen0718@163.com
        </a>

        <div className="mt-24 flex justify-center gap-12">
          <a href="#" className="flex flex-col items-center gap-2 group">
            <div className="w-12 h-12 rounded-full border border-neutral-800 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
              <Linkedin size={20} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">LinkedIn</span>
          </a>
          <a href="#" className="flex flex-col items-center gap-2 group">
            <div className="w-12 h-12 rounded-full border border-neutral-800 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
              <Github size={20} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">GitHub</span>
          </a>
        </div>

        <div className="mt-32 pt-12 border-t border-neutral-900 text-[10px] font-bold text-neutral-600 uppercase tracking-[0.2em]">
          © 2024 WILLIAM CHEN. DESIGNED FOR THE AI ERA.
        </div>
      </div>
    </section>
  );
};
