import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import { knowledgeData } from '../data/knowledge';
import { motion } from 'motion/react';
import { Play, ExternalLink } from 'lucide-react';

export const KnowledgeStack = () => {
  const { lang, t } = useI18n();

  return (
    <section id="knowledge" className="py-24 px-6 bg-neutral-50">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900">
            <span className="text-blue-600 mr-4">06</span>
            {t.knowledge.title}
          </h2>
        </div>

        {/* Featured Videos */}
        <div className="mb-20">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
            <span className="w-1 h-6 bg-blue-600 rounded-full" />
            {t.knowledge.videos}
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {knowledgeData.videos.map((video, index) => (
              <motion.a
                key={video.id}
                href={video.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group block bg-white border border-neutral-200 rounded-3xl overflow-hidden hover:border-blue-600 transition-all duration-500"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title[lang]} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play size={20} className="text-black fill-black ml-1" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-lg font-bold mb-2 group-hover:text-blue-600 transition-colors">
                    {video.title[lang]}
                  </h4>
                  <p className="text-sm text-neutral-500">
                    {video.description[lang]}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Products I Like */}
        <div>
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
            <span className="w-1 h-6 bg-blue-600 rounded-full" />
            {t.knowledge.products}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {knowledgeData.products.map((product, index) => (
              <motion.a
                key={product.id}
                href={product.link}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 bg-white border border-neutral-200 rounded-[2rem] hover:border-blue-600 transition-all duration-500 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-2xl overflow-hidden mb-6 border border-neutral-100 shadow-sm group-hover:shadow-md transition-shadow">
                  <img 
                    src={product.thumbnail} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="font-bold mb-2 group-hover:text-blue-600 transition-colors flex items-center gap-1">
                  {product.name} <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </h4>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  {product.description[lang]}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
