import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import { toolsData } from '../data/tools';
import { motion } from 'motion/react';
import { Code, MessageSquare, Search, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const IconMap: Record<string, any> = {
  Code,
  MessageSquare,
  Search
};

export const Tools = () => {
  const { lang, t } = useI18n();

  return (
    <section id="tools" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900">
            <span className="text-blue-600 mr-4">03</span>
            {t.tools.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {toolsData.map((tool, index) => {
            const Icon = IconMap[tool.icon];
            return (
              <motion.div
                key={tool.slug}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 bg-white border border-neutral-200 rounded-[2rem] hover:border-black transition-all duration-500 flex flex-col"
              >
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Icon size={20} />
                </div>
                <h3 className="text-xl font-bold mb-2">{tool.name}</h3>
                <p className="text-sm text-neutral-500 mb-6 flex-grow">
                  {tool.description[lang]}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {tool.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-blue-50/50 border border-blue-100 rounded-md text-blue-600">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link 
                  to={`/tools/${tool.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600 group-hover:translate-x-1 transition-transform"
                >
                  {t.tools.view_usage} <ArrowUpRight size={14} />
                </Link>
              </motion.div>
            );
          })}
          
          {/* Placeholder for future tools */}
          <div className="p-8 border border-dashed border-neutral-200 rounded-[2rem] flex flex-col items-center justify-center text-center">
            <p className="text-xs font-bold text-neutral-300 uppercase tracking-widest">
              {t.tools.empty}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
