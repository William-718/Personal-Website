import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Career } from '../components/Career';
import { Tools } from '../components/Tools';
import { Prompts } from '../components/Prompts';
import { Insights } from '../components/Insights';
import { KnowledgeStack } from '../components/KnowledgeStack';
import { Contact } from '../components/Contact';
import { motion } from 'motion/react';

export const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white text-black font-sans selection:bg-black selection:text-white"
    >
      <Navbar />
      <Hero />
      <Career />
      <Tools />
      <Prompts />
      <Insights />
      <KnowledgeStack />
      <Contact />
    </motion.div>
  );
};
