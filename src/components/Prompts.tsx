import React, { useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { promptsData } from '../data/prompts';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, Check, ChevronDown } from 'lucide-react';

export const Prompts = () => {
  const { lang, t } = useI18n();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const handleCopy = (e: React.MouseEvent, id: string, content: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="prompts" className="py-24 px-6 bg-neutral-50">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900">
            <span className="text-blue-600 mr-4">04</span>
            {t.prompts.title}
          </h2>
        </div>

        <div className="grid gap-4">
          {promptsData.map((prompt, index) => (
            <motion.div
              key={prompt.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-neutral-200 rounded-2xl overflow-hidden transition-all duration-300 hover:border-blue-200"
            >
              <div 
                className="p-6 flex justify-between items-center cursor-pointer select-none"
                onClick={() => toggleAccordion(prompt.id)}
              >
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 px-2 py-1 bg-blue-50 border border-blue-100 rounded-md">
                    {prompt.category[lang]}
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900">{prompt.title[lang]}</h3>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={(e) => handleCopy(e, prompt.id, prompt.content)}
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:bg-neutral-100 px-4 py-2 rounded-full transition-colors"
                  >
                    {copiedId === prompt.id ? (
                      <><Check size={14} className="text-emerald-500" /> {t.prompts.copied}</>
                    ) : (
                      <><Copy size={14} /> {t.prompts.copy}</>
                    )}
                  </button>
                  <motion.div
                    animate={{ rotate: openId === prompt.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-neutral-400"
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </div>
              </div>
              
              <AnimatePresence>
                {openId === prompt.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-8 pt-2 border-t border-neutral-50">
                      <div className="mb-6">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 block mb-2">
                          {t.prompts.usage}
                        </span>
                        <p className="text-sm text-neutral-600 leading-relaxed">
                          {prompt.usage[lang]}
                        </p>
                      </div>
                      <div className="p-6 bg-neutral-900 rounded-xl relative group">
                        <code className="text-neutral-300 text-sm font-mono leading-relaxed block whitespace-pre-wrap">
                          {prompt.content}
                        </code>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
