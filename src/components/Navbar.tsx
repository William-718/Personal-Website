import React, { useState, useEffect } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { Menu, X, Globe } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Navbar = () => {
  const { lang, setLang, t } = useI18n();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'intro', label: t.nav.intro },
    { id: 'career', label: t.nav.career },
    { id: 'tools', label: t.nav.tools },
    { id: 'prompts', label: t.nav.prompts },
    { id: 'insights', label: t.nav.insights },
    { id: 'knowledge', label: t.nav.knowledge },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      sections.forEach(section => {
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems]);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
      isScrolled ? "bg-white/80 backdrop-blur-md border-neutral-200 py-3" : "bg-transparent border-transparent py-6"
    )}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="text-xl font-bold tracking-tighter cursor-pointer"
          onClick={() => scrollTo('intro')}
        >
          WILLIAM<span className="text-blue-600">.</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={cn(
                  "text-xs font-medium tracking-widest uppercase transition-colors",
                  activeSection === item.id ? "text-blue-600" : "text-neutral-400 hover:text-black"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          
          <div className="h-4 w-[1px] bg-neutral-200 mx-2" />
          
          <button
            onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
            className="flex items-center gap-2 text-xs font-bold hover:bg-blue-50 hover:text-blue-600 px-3 py-1.5 rounded-full transition-colors"
          >
            <Globe size={14} />
            {lang === 'zh' ? 'EN' : '中文'}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')} className="p-2">
            <Globe size={18} />
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-neutral-200 p-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={cn(
                "text-left text-sm font-medium uppercase tracking-widest",
                activeSection === item.id ? "text-blue-600" : "text-neutral-400"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};
