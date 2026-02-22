import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import { insightsData } from '../data/insights';
import { motion } from 'motion/react';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Insights = () => {
  const { lang, t } = useI18n();

  return (
    <section id="insights" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900">
            <span className="text-blue-600 mr-4">05</span>
            {t.insights.title}
          </h2>
        </div>

        <div className="grid gap-12">
          {insightsData.map((insight, index) => (
            <motion.div
              key={insight.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group grid md:grid-cols-[1fr_2fr] gap-8 items-start"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black uppercase tracking-tighter bg-black text-white px-2 py-0.5 rounded">
                    {insight.badge}
                  </span>
                  <div className="flex gap-2">
                    {insight.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {insight.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {insight.readTime}</span>
                </div>
              </div>

              <div>
                <Link to={`/insights/${insight.slug}`}>
                  <h3 className="text-3xl font-bold mb-4 group-hover:text-neutral-600 transition-colors leading-tight">
                    {insight.title[lang]}
                  </h3>
                </Link>
                <p className="text-neutral-500 mb-6 leading-relaxed">
                  {insight.summary[lang]}
                </p>
                <Link 
                  to={`/insights/${insight.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest border-b-2 border-blue-600 pb-1 text-blue-600 hover:gap-4 transition-all"
                >
                  {t.insights.read_more} <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
