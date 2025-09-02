import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { gsap } from 'gsap';
import { useTranslation } from '../context/TranslationContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const { language, setLanguage, t } = useTranslation();
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLSpanElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animación inicial del header
      gsap.fromTo(headerRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 }
      );

      // Animación del logo
      gsap.fromTo(logoRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.7)", delay: 0.5 }
      );

      // Animación de la navegación
      gsap.fromTo(navRef.current?.children || [],
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out", delay: 0.7 }
      );

    }, headerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (mobileMenuRef.current) {
      if (isMenuOpen) {
        gsap.fromTo(mobileMenuRef.current,
          { height: 0, opacity: 0 },
          { height: "auto", opacity: 1, duration: 0.3, ease: "power2.out" }
        );
        gsap.fromTo(mobileMenuRef.current.children,
          { y: -20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.3, stagger: 0.05, ease: "power2.out", delay: 0.1 }
        );
      } else {
        gsap.to(mobileMenuRef.current,
          { height: 0, opacity: 0, duration: 0.3, ease: "power2.in" }
        );
      }
    }
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const toggleLanguage = () => {
    setLanguage(language === 'es' ? 'en' : 'es');
  };

  const menuItems = [
    { label: t('nav.home'), href: '#hero' },
    { label: t('nav.about'), href: '#sobre-mi' },
    { label: t('nav.services'), href: '#servicios' },
    { label: t('nav.results'), href: '#resultados' },
    { label: t('nav.plans'), href: '#planes' },
    { label: t('nav.contact'), href: '#contacto' }
  ];

  return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <a 
              href="#hero"
              ref={logoRef} 
              className="text-xl font-bold text-[rgb(19,43,60)] hover:text-[rgb(19,43,60)]/80 transition-colors duration-300 cursor-pointer"
            >
              JHON JIMÉNEZ
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav ref={navRef} className="hidden md:block">
            <div className="flex items-center space-x-8">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="text-[rgb(19,43,60)] hover:text-[rgb(19,43,60)]/80 px-3 py-2 text-sm font-medium transition-colors duration-200"
                >
                  {item.label}
                </a>
              ))}
              
              {/* Language Toggle Button */}
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-2 text-[rgb(19,43,60)] hover:text-[rgb(19,43,60)]/80 px-3 py-2 text-sm font-medium transition-colors duration-200 border border-[rgb(19,43,60)]/20 rounded-full hover:border-[rgb(19,43,60)]/40"
              >
                <Globe size={16} />
                <span className="uppercase font-semibold">
                  {language === 'es' ? 'EN' : 'ES'}
                </span>
              </button>
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-[rgb(19,43,60)] hover:text-[rgb(19,43,60)]/80 p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div ref={mobileMenuRef} className="md:hidden overflow-hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-100">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="text-[rgb(19,43,60)] hover:text-[rgb(19,43,60)]/80 block px-3 py-2 text-base font-medium transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              
              {/* Mobile Language Toggle */}
              <button
                onClick={() => {
                  toggleLanguage();
                  setIsMenuOpen(false);
                }}
                className="flex items-center space-x-3 text-[rgb(19,43,60)] hover:text-[rgb(19,43,60)]/80 px-3 py-2 text-base font-medium transition-colors duration-200"
              >
                <Globe size={20} />
                <span>
                  {t('nav.language')}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;