import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useModals } from '../../context/ModalContext';
import { Button } from '../ui/Button';
import { X, Calendar, Mail, User, Building, Phone, CheckCircle2, ArrowRight } from 'lucide-react';

export const DemoModal: React.FC = () => {
  const { demoModalOpen, closeDemoModal } = useModals();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('Tomorrow, 2:00 PM EST');
  const [repsCount, setRepsCount] = useState('10-50 reps');

  const [errors, setErrors] = useState<{ name?: string; email?: string; company?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  if (!demoModalOpen) return null;

  const validate = () => {
    const errs: { name?: string; email?: string; company?: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) errs.name = 'Name is required';
    if (!email.trim()) {
      errs.email = 'Work email is required';
    } else if (!emailRegex.test(email)) {
      errs.email = 'Please enter a valid work email';
    }
    if (!company.trim()) errs.company = 'Company is required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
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
        <div className="p-6 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC]">
          <div>
            <span className="text-xs font-bold text-[#0B5FFF] uppercase tracking-wider block">
              Direct Sales Consultation
            </span>
            <h3 className="text-lg font-extrabold text-[#0F172A]">
              Book a 1-on-1 Product Demo
            </h3>
          </div>
          <button
            onClick={closeDemoModal}
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-[#0F172A]">Demo Confirmed!</h4>
            <p className="text-sm text-[#64748B] max-w-sm mx-auto">
              We have reserved <strong>{date}</strong> for {name} ({company}). A calendar invitation with Zoom link has been sent to <strong>{email}</strong>.
            </p>
            <Button variant="navy" size="md" onClick={closeDemoModal}>
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Your Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Marcus Vance"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`w-full pl-9 pr-3 py-2 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5FFF] ${
                      errors.name ? 'border-[#EF4444]' : 'border-[#E2E8F0]'
                    }`}
                  />
                </div>
                {errors.name && <p className="mt-1 text-xs text-[#EF4444]">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Work Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full pl-9 pr-3 py-2 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5FFF] ${
                      errors.email ? 'border-[#EF4444]' : 'border-[#E2E8F0]'
                    }`}
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs text-[#EF4444]">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Company</label>
                <div className="relative">
                  <Building className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Acme Corp"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className={`w-full pl-9 pr-3 py-2 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5FFF] ${
                      errors.company ? 'border-[#EF4444]' : 'border-[#E2E8F0]'
                    }`}
                  />
                </div>
                {errors.company && <p className="mt-1 text-xs text-[#EF4444]">{errors.company}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-[#E2E8F0] bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5FFF]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Preferred Time</label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-[#E2E8F0] bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5FFF] text-[#0F172A]"
                  >
                    <option value="Today, 4:00 PM EST">Today, 4:00 PM EST</option>
                    <option value="Tomorrow, 10:00 AM EST">Tomorrow, 10:00 AM EST</option>
                    <option value="Tomorrow, 2:00 PM EST">Tomorrow, 2:00 PM EST</option>
                    <option value="Thursday, 11:00 AM EST">Thursday, 11:00 AM EST</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Sales Team Size</label>
                <select
                  value={repsCount}
                  onChange={(e) => setRepsCount(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-[#E2E8F0] bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5FFF] text-[#0F172A]"
                >
                  <option value="1-5 reps">1-5 sales reps</option>
                  <option value="6-20 reps">6-20 sales reps</option>
                  <option value="21-50 reps">21-50 sales reps</option>
                  <option value="50+ reps">50+ enterprise reps</option>
                </select>
              </div>
            </div>

            <div className="pt-3">
              <Button
                type="submit"
                variant="navy"
                size="md"
                className="w-full justify-center"
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                Schedule 20-Min Guided Walkthrough
              </Button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};
