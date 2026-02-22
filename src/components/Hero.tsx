import React, { useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  const { t } = useI18n();
  const [activeCta, setActiveCta] = useState('tools');

  const handleCtaClick = (id: string) => {
    setActiveCta(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const getBtnClass = (id: string) => {
    const base = "px-6 py-3 rounded-full font-bold text-sm transition-all flex items-center gap-2 border";
    if (activeCta === id) {
      return `${base} bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100`;
    }
    return `${base} bg-white border-neutral-200 text-neutral-600 hover:border-blue-600 hover:text-blue-600`;
  };

  return (
    <section id="intro" className="min-h-screen flex flex-col justify-center pt-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
        {/* Left Content */}
        <div className="relative z-10">
          {/* Status Bar */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
              {t.status.prefix}: {t.status.building} • {t.status.writing} • {t.status.open}
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-bold tracking-tighter mb-6"
          >
            {t.hero.title}<span className="text-blue-600">.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl font-medium text-neutral-900 mb-8 leading-tight max-w-2xl"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-neutral-500 text-lg leading-relaxed mb-12 max-w-2xl"
          >
            {t.hero.description}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <button 
              onClick={() => handleCtaClick('tools')}
              className={getBtnClass('tools')}
            >
              {t.hero.cta_tools} <ArrowRight size={14} />
            </button>
            <button 
              onClick={() => handleCtaClick('knowledge')}
              className={getBtnClass('knowledge')}
            >
              {t.hero.cta_knowledge} <ArrowRight size={14} />
            </button>
            <button 
              onClick={() => handleCtaClick('insights')}
              className={getBtnClass('insights')}
            >
              {t.hero.cta_insights} <ArrowRight size={14} />
            </button>
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-[3/4] w-full max-w-md mx-auto">
            {/* Decorative Blue Elements */}
            <div className="absolute -top-4 -right-4 w-full h-full border-2 border-blue-600 rounded-[2.5rem] -z-10" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-100 rounded-full blur-3xl -z-10" />
            
            {/* Main Image Container */}
            <div className="w-full h-full rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="/me.JPG" 
                alt="William Chen"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-neutral-100">
              <div className="text-3xl font-bold tracking-tighter text-blue-600">AI-Native</div>
              <div className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Growth Strategist</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
