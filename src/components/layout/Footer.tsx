import React from 'react';
import { ArrowUpRight, Github, Twitter, Linkedin, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-[#E2E8F0] text-[#0F172A] pt-16 pb-12">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8 pb-12 border-b border-[#E2E8F0]">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0B5FFF] to-[#00B2FF] flex items-center justify-center text-white shadow-soft-sm">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                Nexus <span className="text-[#0B5FFF]">CRM</span>
              </span>
            </div>

            <p className="text-sm text-[#64748B] leading-relaxed max-w-sm">
              The modern customer relationship platform built for fast-moving sales teams, startups, and growing enterprises. Manage leads, close deals, and forecast revenue with certainty.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#DCFCE7] border border-[#16A34A]/20 text-xs font-semibold text-[#16A34A]">
              <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse"></span>
              All systems operational (99.98% uptime)
            </div>
          </div>

          {/* Links Column 1: Product */}
          <div>
            <h4 className="text-xs font-bold text-[#0F172A] tracking-wider uppercase mb-4">
              Product
            </h4>
            <ul className="space-y-2.5 text-sm text-[#64748B]">
              <li><a href="#features" className="hover:text-[#0B5FFF] transition-colors">Visual Pipeline</a></li>
              <li><a href="#features" className="hover:text-[#0B5FFF] transition-colors">Contact Intelligence</a></li>
              <li><a href="#features" className="hover:text-[#0B5FFF] transition-colors">Smart Workflows</a></li>
              <li><a href="#features" className="hover:text-[#0B5FFF] transition-colors">Revenue Forecasting</a></li>
              <li><a href="#features" className="hover:text-[#0B5FFF] transition-colors">Omnichannel Sync</a></li>
              <li><a href="#tour" className="hover:text-[#0B5FFF] transition-colors flex items-center gap-1">Live Tour <ArrowUpRight className="w-3.5 h-3.5" /></a></li>
            </ul>
          </div>

          {/* Links Column 2: Solutions */}
          <div>
            <h4 className="text-xs font-bold text-[#0F172A] tracking-wider uppercase mb-4">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-sm text-[#64748B]">
              <li><a href="#solutions" className="hover:text-[#0B5FFF] transition-colors">For Sales Teams</a></li>
              <li><a href="#solutions" className="hover:text-[#0B5FFF] transition-colors">For Startups</a></li>
              <li><a href="#solutions" className="hover:text-[#0B5FFF] transition-colors">For Growing SMBs</a></li>
              <li><a href="#solutions" className="hover:text-[#0B5FFF] transition-colors">Consulting & Agencies</a></li>
              <li><a href="#pricing" className="hover:text-[#0B5FFF] transition-colors">Pricing Comparison</a></li>
            </ul>
          </div>

          {/* Links Column 3: Resources */}
          <div>
            <h4 className="text-xs font-bold text-[#0F172A] tracking-wider uppercase mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5 text-sm text-[#64748B]">
              <li><a href="#faq" className="hover:text-[#0B5FFF] transition-colors">Help Center & FAQ</a></li>
              <li><a href="#faq" className="hover:text-[#0B5FFF] transition-colors">API Documentation</a></li>
              <li><a href="#faq" className="hover:text-[#0B5FFF] transition-colors">Migration Guides</a></li>
              <li><a href="#faq" className="hover:text-[#0B5FFF] transition-colors">Sales Playbooks</a></li>
              <li><a href="#faq" className="hover:text-[#0B5FFF] transition-colors">Release Notes</a></li>
            </ul>
          </div>

          {/* Links Column 4: Company & Legal */}
          <div>
            <h4 className="text-xs font-bold text-[#0F172A] tracking-wider uppercase mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-[#64748B]">
              <li><a href="#about" className="hover:text-[#0B5FFF] transition-colors">About Us</a></li>
              <li><a href="#about" className="hover:text-[#0B5FFF] transition-colors">Careers <span className="text-[10px] bg-[#E6F0FF] text-[#0B5FFF] font-bold px-1.5 py-0.5 rounded ml-1">We're hiring</span></a></li>
              <li><a href="#privacy" className="hover:text-[#0B5FFF] transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-[#0B5FFF] transition-colors">Terms of Service</a></li>
              <li><a href="#security" className="hover:text-[#0B5FFF] transition-colors">Security & SOC2</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p className="flex items-center gap-1">
            © {new Date().getFullYear()} Nexus CRM, Inc. Crafted with{' '}
            <Heart className="w-3.5 h-3.5 text-[#0B5FFF] fill-[#0B5FFF]" /> for sales leaders worldwide.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="p-2 rounded-lg text-[#64748B] hover:text-[#0B5FFF] hover:bg-[#F3F8FF] transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg text-[#64748B] hover:text-[#0B5FFF] hover:bg-[#F3F8FF] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg text-[#64748B] hover:text-[#0B5FFF] hover:bg-[#F3F8FF] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
