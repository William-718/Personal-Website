import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { insightsData } from '../data/insights';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';

export const InsightDetail = () => {
  const { slug } = useParams();
  const { lang, t } = useI18n();
  const insight = insightsData.find(i => i.slug === slug);

  if (!insight) return <div className="p-20 text-center">{t.common.loading}</div>;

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

        <div className="mb-12">
          <div className="flex items-center gap-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-4">
            <span className="bg-black text-white px-2 py-0.5 rounded">{insight.badge}</span>
            <span className="flex items-center gap-1"><Calendar size={12} /> {insight.date}</span>
            <span className="flex items-center gap-1"><Clock size={12} /> {insight.readTime}</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter leading-tight mb-8">
            {insight.title[lang]}
          </h1>
          <p className="text-xl text-neutral-500 italic border-l-4 border-neutral-200 pl-6">
            {insight.summary[lang]}
          </p>
        </div>

        <article className="prose prose-neutral max-w-none">
          {/* Placeholder for actual content - in a real app this would be Markdown */}
          <div className="space-y-6 text-lg text-neutral-800 leading-relaxed">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <h2 className="text-2xl font-bold mt-12 mb-4">The Shift in Growth Paradigms</h2>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <blockquote className="p-6 bg-neutral-50 rounded-2xl border-l-4 border-black font-medium">
              "AI is not just a tool; it's the new infrastructure of growth."
            </blockquote>
            <p>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            </p>
          </div>
        </article>
      </div>
    </motion.div>
  );
};
