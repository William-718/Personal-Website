import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import { experienceData } from '../data/experience';
import { motion } from 'motion/react';

export const Career = () => {
  const { lang, t } = useI18n();

  return (
    <section id="career" className="py-24 px-6 bg-neutral-50">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900">
            <span className="text-blue-600 mr-4">02</span>
            {t.career.title}
          </h2>
        </div>

        <div className="space-y-24">
          {experienceData.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="grid md:grid-cols-[1fr_2fr] gap-12"
            >
              <div>
                <div className="text-xs font-bold text-neutral-400 mb-2">{exp.period}</div>
                <h3 className="text-2xl font-bold mb-1">{exp.company[lang]}</h3>
                <p className="text-neutral-500 font-medium mb-6">{exp.role[lang]}</p>
                
                <div className="space-y-4">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                    {t.career.metrics_label}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {exp.metrics.map((m, i) => (
                      <div key={i} className="p-4 bg-white border border-neutral-200 rounded-2xl hover:border-blue-200 transition-colors">
                        <div className="text-2xl font-bold tracking-tighter text-blue-600">{m.value}</div>
                        <div className="text-[10px] font-bold text-neutral-400 uppercase mt-1">
                          {m.label[lang]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <p className="text-lg text-neutral-800 mb-6 font-medium leading-snug">
                  {exp.description[lang]}
                </p>
                <ul className="space-y-4">
                  {exp.bullets[lang].map((bullet, i) => (
                    <li key={i} className="flex gap-4 text-neutral-500 leading-relaxed">
                      <span className="text-black font-bold">/</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
