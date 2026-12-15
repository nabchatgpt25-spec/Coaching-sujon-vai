import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PageMeta } from '../../components/ui';

export function ContactPage() {
  const { pushToast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [subject, setSubject] = useState('Course & Batch Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (mobile.trim().length < 10) {
      setError('Please enter a valid mobile number (at least 10 digits).');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please enter a short message (at least 10 characters).');
      return;
    }

    setError('');
    setSubmitted(true);
    pushToast('Demo inquiry recorded locally (no live backend connected yet)', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageMeta
        title="Contact & Student Inquiries — Aspire Scholar"
        description="Submit course, admission track, or platform questions through the Aspire Scholar inquiry form."
      />

      <div className="max-w-2xl mb-10">
        <p className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5]">
          Student Support & Academic Inquiries
        </p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
          Contact <span className="text-[#F5B52E]">Aspire Scholar</span>
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Have questions about Medical, Engineering, University, or HSC preparation programs? Send an inquiry below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Inquiry Recorded (Demo Mode)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                Thank you, {name}. Your message regarding "{subject}" was validated and stored in this demo session. Live email & support ticket routing will connect in a later backend phase.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMobile('');
                  setMessage('');
                }}
                className="rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Send Another Demo Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-600 dark:text-rose-300">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Nafisa Tabassum"
                    className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#101827] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#101827] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#101827] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Subject / Topic
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#101827] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
                  >
                    <option value="Course & Batch Inquiry">Course & Batch Inquiry</option>
                    <option value="Medical Admission Track">Medical Admission Track</option>
                    <option value="Engineering Admission Track">Engineering Admission Track</option>
                    <option value="University & HSC Track">University & HSC Track</option>
                    <option value="Technical & Portal Support">Technical & Portal Support</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your question about courses, syllabus structure, or demo portal access..."
                  className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#101827] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-6 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                Submit Demo Inquiry
              </button>
            </form>
          )}
        </div>

        {/* Official Contact Details */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-6 space-y-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Official Contact Channels
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Reach out to us directly by phone, email, Facebook, or visit our address below.
            </p>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#176B9A] dark:text-[#20B8C5] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="font-medium text-slate-900 dark:text-white">Support Email</p>
                  <a
                    href="mailto:aspirescholars1763@gmail.com"
                    className="text-xs text-[#176B9A] dark:text-[#20B8C5] hover:underline break-all"
                  >
                    aspirescholars1763@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#176B9A] dark:text-[#20B8C5] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">Student Helpline</p>
                  <a
                    href="tel:01340624074"
                    className="text-xs font-mono text-[#176B9A] dark:text-[#20B8C5] hover:underline"
                  >
                    01340624074
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#176B9A] dark:text-[#20B8C5] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">Address</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Shaheed Ziaur Rahman Medical College
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ExternalLink className="w-4 h-4 text-[#176B9A] dark:text-[#20B8C5] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="font-medium text-slate-900 dark:text-white">Facebook</p>
                  <a
                    href="https://www.facebook.com/share/1AatfPsctN/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#176B9A] dark:text-[#20B8C5] hover:underline break-all"
                  >
                    https://www.facebook.com/share/1AatfPsctN/
                  </a>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
