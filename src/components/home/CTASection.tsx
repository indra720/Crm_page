import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { useModals } from '../../context/ModalContext';
import { ArrowRight, CheckCircle2, Sparkles, ShieldCheck, AlertCircle } from 'lucide-react';

export const CTASection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { openTrialModal } = useModals();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      setError('Please enter a valid work email address');
      return;
    }
    setError('');
    setSubmitted(true);
    setTimeout(() => {
      openTrialModal('Professional');
    }, 800);
  };

  return (
    <section className="py-20 bg-[#0A1F6B] text-white relative overflow-hidden">
      {/* Background radial blue glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#0B5FFF]/25 rounded-full blur-[90px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10 text-center space-y-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#0B5FFF]/20 text-[#00B2FF] border border-[#00B2FF]/30">
          <Sparkles className="w-3.5 h-3.5" />
          ACCELERATE YOUR PIPELINE TODAY
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight max-w-3xl mx-auto">
          Ready to Build Better Relationships and{' '}
          <span className="text-[#00B2FF]">Grow Faster?</span>
        </h2>

        <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
          Join over 14,000+ high-performing sales teams who manage contacts, close pipeline deals, and forecast revenue with Nexus CRM.
        </p>

        {/* Action Form */}
        <div className="max-w-md mx-auto pt-2">
          {submitted ? (
            <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-center space-y-2 animate-in fade-in duration-300">
              <div className="w-10 h-10 mx-auto rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-white">Your invitation is on the way!</p>
              <p className="text-xs text-[#CBD5E1]">Check {email} to launch your 14-day free trial.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  placeholder="Enter your work email..."
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  className={`flex-1 px-4 py-3 rounded-xl text-sm bg-white text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#00B2FF] ${
                    error ? 'border-2 border-[#EF4444]' : ''
                  }`}
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  iconRight={<ArrowRight className="w-4 h-4" />}
                  className="shadow-glow-primary sm:w-auto"
                >
                  Start Free Trial
                </Button>
              </div>
              {error && (
                <p className="text-xs text-[#FCA5A5] flex items-center justify-center gap-1 font-semibold">
                  <AlertCircle className="w-3.5 h-3.5" /> {error}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Reassurance points */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#CBD5E1] pt-2">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#00B2FF]" />
            14-day free trial
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#00B2FF]" />
            No credit card required
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#00B2FF]" />
            Cancel anytime
          </span>
        </div>
      </div>
    </section>
  );
};
