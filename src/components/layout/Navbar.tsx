import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS } from '../../data/mockData';
import { Button } from '../ui/Button';
import { useModals } from '../../context/ModalContext';
import { Menu, X, ArrowRight, ChevronRight, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { openAuthModal, openTrialModal } = useModals();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Section tracking
      const sections = ['home', 'features', 'solutions', 'pricing', 'faq'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft-sm border-b border-[#E2E8F0] py-3'
          : 'bg-white border-b border-[#E2E8F0]/80 py-4'
      }`}
    >
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#home"
            className="flex items-center gap-2 sm:gap-3 group focus:outline-none shrink-0"
            aria-label="Nexus CRM Home"
          >
            <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-[#0B5FFF] to-[#00B2FF] text-white shadow-soft-sm group-hover:scale-105 transition-transform duration-200">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 sm:w-5 sm:h-5"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#00B2FF] rounded-full border-2 border-white animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0F172A] flex items-center gap-1">
                Nexus <span className="text-[#0B5FFF]">CRM</span>
              </span>
            </div>
          </a>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map((item) => {
              const targetId = item.href.replace('#', '');
              const isActive = activeSection === targetId;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 relative ${
                    isActive
                      ? 'text-[#0B5FFF] bg-[#E6F0FF]/60 font-semibold'
                      : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F3F8FF]'
                  }`}
                >
                  {item.label}
                  {item.badge && (
                    <span className="ml-1.5 px-1.5 py-0.5 text-[10px] font-bold bg-[#E6F0FF] text-[#0B5FFF] rounded-md border border-[#0B5FFF]/20">
                      {item.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => openAuthModal('signin')}
              className="text-sm font-semibold text-[#64748B] hover:text-[#0F172A] px-3.5 py-2 rounded-lg hover:bg-[#F3F8FF] transition-colors"
            >
              Sign In
            </button>
            {/* Get Started button in Deep Navy #0A1F6B as strictly required */}
            <Button
              variant="navy"
              size="sm"
              iconRight={<ArrowRight className="w-4 h-4" />}
              onClick={() => openTrialModal('Professional')}
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-1.5 sm:gap-2">
            <Button
              variant="navy"
              size="sm"
              className="text-xs px-2.5 py-1 h-7 sm:h-8 font-bold hidden sm:inline-flex"
              onClick={() => openTrialModal('Professional')}
            >
              Get Started
            </Button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 sm:p-2 rounded-lg text-[#0F172A] hover:bg-[#F3F8FF] focus:outline-none focus:ring-2 focus:ring-[#0B5FFF]"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation with Slow In, Slow Out easing */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-b border-[#E2E8F0] bg-white shadow-soft-lg overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-1">
              <div className="pb-3 mb-2 border-b border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                <span>Navigation Menu</span>
                <span className="flex items-center gap-1 text-[#0B5FFF] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" /> High-Performance CRM
                </span>
              </div>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-base font-medium text-[#0F172A] hover:bg-[#E6F0FF] hover:text-[#0B5FFF] transition-colors active:scale-[0.98]"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                </a>
              ))}

              <div className="pt-4 mt-2 border-t border-[#E2E8F0] space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuthModal('signin');
                  }}
                  className="w-full flex items-center justify-center py-2.5 rounded-xl text-sm font-semibold text-[#0F172A] border border-[#E2E8F0] hover:bg-[#F3F8FF] active:scale-[0.98] transition-all"
                >
                  Sign In
                </button>
                <Button
                  variant="navy"
                  size="md"
                  className="w-full justify-center"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openTrialModal('Professional');
                  }}
                >
                  Get Started Free
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
