import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useModals } from '../../context/ModalContext';
import { Button } from '../ui/Button';
import { X, CheckCircle2, ArrowRight, Sparkles, Building, Mail, User, Users, AlertCircle } from 'lucide-react';

export const TrialModal: React.FC = () => {
  const { trialModalOpen, closeTrialModal, selectedPlan } = useModals();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [teamSize, setTeamSize] = useState('6-20 reps');

  const [errors, setErrors] = useState<{ fullName?: string; email?: string; company?: string }>({});
  const [step, setStep] = useState<'form' | 'provisioning' | 'ready'>('form');
  const [provisionProgress, setProvisionProgress] = useState(0);

  useEffect(() => {
    if (trialModalOpen) {
      setFullName('');
      setEmail('');
      setCompany('');
      setErrors({});
      setStep('form');
      setProvisionProgress(0);
    }
  }, [trialModalOpen]);

  if (!trialModalOpen) return null;

  const validate = () => {
    const errs: { fullName?: string; email?: string; company?: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!fullName.trim()) errs.fullName = 'Please enter your full name';
    if (!email.trim()) {
      errs.email = 'Work email is required';
    } else if (!emailRegex.test(email)) {
      errs.email = 'Please enter a valid work email address';
    }
    if (!company.trim()) errs.company = 'Company name is required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStep('provisioning');
    let progress = 10;
    const timer = setInterval(() => {
      progress += 25;
      setProvisionProgress(progress);
      if (progress >= 100) {
        clearInterval(timer);
        setTimeout(() => setStep('ready'), 300);
      }
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/60 backdrop-blur-sm animate-in fade-in duration-200">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#E2E8F0] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC]">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#E6F0FF] text-[#0B5FFF] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              14-Day Free Access • {selectedPlan} Tier
            </div>
            <h3 className="text-lg font-extrabold text-[#0F172A]">
              Launch Your Sales Workspace
            </h3>
          </div>
          <button
            onClick={closeTrialModal}
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {step === 'form' && (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0F172A] mb-1">Your Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Marcus Vance"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                  }}
                  className={`w-full pl-9 pr-3 py-2 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5FFF] ${
                    errors.fullName ? 'border-[#EF4444]' : 'border-[#E2E8F0]'
                  }`}
                />
              </div>
              {errors.fullName && (
                <p className="mt-1 text-xs text-[#EF4444] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F172A] mb-1">Work Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  placeholder="marcus@apextech.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  className={`w-full pl-9 pr-3 py-2 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5FFF] ${
                    errors.email ? 'border-[#EF4444]' : 'border-[#E2E8F0]'
                  }`}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-[#EF4444] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Company Name</label>
                <div className="relative">
                  <Building className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Apex Global"
                    value={company}
                    onChange={(e) => {
                      setCompany(e.target.value);
                      if (errors.company) setErrors({ ...errors, company: undefined });
                    }}
                    className={`w-full pl-9 pr-3 py-2 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5FFF] ${
                      errors.company ? 'border-[#EF4444]' : 'border-[#E2E8F0]'
                    }`}
                  />
                </div>
                {errors.company && (
                  <p className="mt-1 text-xs text-[#EF4444] flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.company}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Sales Team Size</label>
                <div className="relative">
                  <Users className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-[#E2E8F0] bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5FFF] text-[#0F172A]"
                  >
                    <option value="1-5 reps">1-5 sales reps</option>
                    <option value="6-20 reps">6-20 sales reps</option>
                    <option value="21-50 reps">21-50 sales reps</option>
                    <option value="50+ reps">50+ sales reps</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="md"
                className="w-full justify-center shadow-glow-primary"
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                Create My Sales Workspace
              </Button>
            </div>

            <p className="text-[11px] text-[#64748B] text-center pt-1">
              ✓ No credit card required &nbsp;•&nbsp; ✓ Pre-loaded demo deals &nbsp;•&nbsp; ✓ Instant access
            </p>
          </form>
        )}

        {/* Provisioning Loader View */}
        {step === 'provisioning' && (
          <div className="p-10 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#E6F0FF] text-[#0B5FFF] flex items-center justify-center animate-spin">
              <Sparkles className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-[#0F172A]">
                Setting Up Your CRM Workspace...
              </h4>
              <p className="text-xs text-[#64748B] mt-1">
                Configuring deals pipeline, auto-lead routing, and phone dialer for {company || 'your team'}
              </p>
            </div>
            <div className="w-full bg-[#E2E8F0] h-2 rounded-full overflow-hidden max-w-xs mx-auto">
              <div
                className="bg-[#0B5FFF] h-full transition-all duration-300"
                style={{ width: `${provisionProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Ready View */}
        {step === 'ready' && (
          <div className="p-8 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-xl font-extrabold text-[#0F172A]">
                Workspace Successfully Created!
              </h4>
              <p className="text-xs text-[#64748B] mt-1">
                Your sandbox URL is ready:
              </p>
              <div className="mt-2 inline-block px-3 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] font-mono text-xs font-bold text-[#0B5FFF]">
                https://{company.toLowerCase().replace(/[^a-z0-9]/g, '') || 'sales'}.nexus-crm.com
              </div>
            </div>

            <Button
              variant="navy"
              size="md"
              className="w-full justify-center"
              onClick={closeTrialModal}
            >
              Enter Workspace Dashboard
            </Button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
