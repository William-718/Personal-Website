import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { toolsData } from '../data/tools';
import { motion } from 'motion/react';
import { ArrowLeft, Code, MessageSquare, Search } from 'lucide-react';

const IconMap: Record<string, any> = { Code, MessageSquare, Search };

export const ToolDetail = () => {
  const { slug } = useParams();
  const { lang, t } = useI18n();
  const tool = toolsData.find(t => t.slug === slug);

  if (!tool) return <div className="p-20 text-center">{t.common.loading}</div>;

  const Icon = IconMap[tool.icon];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-white py-20 px-6"
    >
      <div className="max-w-3xl mx-auto">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-black mb-12 transition-colors"
        >
          <ArrowLeft size={14} /> {t.common.back}
        </Link>

        <div className="flex items-center gap-6 mb-12">
          <div className="w-20 h-20 bg-black text-white rounded-3xl flex items-center justify-center">
            <Icon size={32} />
          </div>
          <div>
            <h1 className="text-5xl font-bold tracking-tighter">{tool.name}</h1>
            <div className="flex gap-2 mt-2">
              {tool.tags.map(tag => (
                <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-4">Overview</h2>
            <p className="text-xl text-neutral-800 leading-relaxed">
              {tool.description[lang]}
            </p>
          </section>

          <section className="p-8 bg-neutral-50 rounded-[2rem] border border-neutral-200">
            <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-4">My Workflow</h2>
            <p className="text-lg text-neutral-600 leading-relaxed">
              {tool.usage[lang]}
            </p>
          </section>
        </div>
      </div>
    </motion.div>
  );
};
