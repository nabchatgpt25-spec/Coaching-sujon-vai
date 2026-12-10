import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AcademicTrack, UserRole } from '../../types/eduverse';

export function LoginPage() {
  const { switchRole, pushToast } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('student.demo@eduverse.example');
  const [password, setPassword] = useState('demo-password');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 6) {
      setError('Enter a valid email address and a password of at least 6 characters.');
      return;
    }
    setError('');
    switchRole('student');
    pushToast('Signed into Demo Student Workspace', 'success');
    navigate('/dashboard');
  };

  const quickDemoLogin = (role: UserRole, path: string) => {
    switchRole(role);
    navigate(path);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-7">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Sign in to EDUVERSE</h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Access your courses, exam analytics, and study planner.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-600 dark:text-rose-300">
              {error}
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2.5 pr-10 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white py-2.5 text-sm font-semibold transition-colors cursor-pointer"
          >
            Continue to Student Dashboard
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-white/10">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
            Phase 1 Demo Role Shortcuts
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => quickDemoLogin('student', '/dashboard')}
              className="rounded-lg border border-slate-200 dark:border-white/10 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer"
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => quickDemoLogin('teacher', '/teacher')}
              className="rounded-lg border border-slate-200 dark:border-white/10 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer"
            >
              Teacher
            </button>
            <button
              type="button"
              onClick={() => quickDemoLogin('admin', '/admin')}
              className="rounded-lg border border-slate-200 dark:border-white/10 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer"
            >
              Admin
            </button>
          </div>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 text-center">
            New to EDUVERSE?{' '}
            <Link to="/register" className="text-[#176B9A] dark:text-[#20B8C5] font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { switchRole, updateStudentProfile, pushToast } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [track, setTrack] = useState<AcademicTrack>('engineering');
  const [targetYear, setTargetYear] = useState('2026');
  const [error, setError] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 3 || !email.includes('@') || mobile.trim().length < 10) {
      setError('Please complete your full name, valid email, and 11-digit mobile number.');
      return;
    }
    setError('');
    switchRole('student');
    updateStudentProfile({
      name: name.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      institution: institution.trim() || 'Student Institution (Demo)',
      targetTrack: track,
      targetYear,
    });
    pushToast(`Demo profile created for ${name.trim()} (${track.toUpperCase()} ${targetYear})`, 'success');
    navigate('/dashboard');
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-7">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Student Onboarding</h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Set your target admission track and examination year to personalize your study journey.
        </p>

        <form onSubmit={handleRegister} className="mt-6 space-y-4">
          {error && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-600 dark:text-rose-300">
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
                placeholder="e.g., Nafisa Tabassum"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Mobile Number
              </label>
              <input
                type="tel"
                required
                placeholder="017XXXXXXXX"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="student@college.edu.bd"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              College / Institution
            </label>
            <input
              type="text"
              placeholder="e.g., Viqarunnisa Noon School & College"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Target Admission Category
              </label>
              <select
                value={track}
                onChange={(e) => setTrack(e.target.value as AcademicTrack)}
                className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
              >
                <option value="medical">Medical Admission</option>
                <option value="engineering">Engineering (BUET / CKRUET)</option>
                <option value="university">University (DU Ka / GST)</option>
                <option value="hsc">HSC Academic</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Target Exam Year
              </label>
              <select
                value={targetYear}
                onChange={(e) => setTargetYear(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
              >
                <option value="2026">2026</option>
                <option value="2027">2027</option>
                <option value="2028">2028</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white py-2.5 text-sm font-semibold transition-colors cursor-pointer"
          >
            Enter Student Portal (Demo)
          </button>
        </form>

        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 text-center">
          Already enrolled?{' '}
          <Link to="/login" className="text-[#176B9A] dark:text-[#20B8C5] font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
