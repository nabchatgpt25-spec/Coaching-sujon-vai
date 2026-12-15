import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Eye, EyeOff, KeyRound, Loader2, Mail } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LanguageCode, UserRole } from '../../types/eduverse';
import { PageMeta } from '../../components/ui';

function getDestinationByRole(role: UserRole): string {
  return role === 'teacher' || role === 'admin' ? '/teacher' : '/dashboard';
}

function getFirebaseErrorCode(err: unknown): string {
  if (typeof err === 'object' && err !== null && 'code' in err && typeof (err as { code: unknown }).code === 'string') {
    return (err as { code: string }).code;
  }
  return '';
}

function formatAuthError(err: unknown, lang: LanguageCode): string {
  const code = getFirebaseErrorCode(err);
  const isBn = lang === 'bn';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
      return isBn
        ? 'ভুল ইমেইল অথবা পাসওয়ার্ড। অনুগ্রহ করে আবার চেষ্টা করুন।'
        : 'Incorrect email or password. Please check your credentials and try again.';
    case 'auth/user-not-found':
      return isBn
        ? 'এই ইমেইল ঠিকানায় কোনো অ্যাকাউন্ট পাওয়া যায়নি। অনুগ্রহ করে সাইন আপ করুন।'
        : 'No account found with this email address. Please sign up first.';
    case 'auth/invalid-email':
      return isBn
        ? 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।'
        : 'Please enter a valid email address.';
    case 'auth/email-already-in-use':
      return isBn
        ? 'এই ইমেইল দিয়ে আগেই একটি অ্যাকাউন্ট তৈরি করা হয়েছে। অনুগ্রহ করে লগইন করুন।'
        : 'An account with this email already exists. Please log in instead.';
    case 'auth/weak-password':
      return isBn
        ? 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।'
        : 'Password must be at least 6 characters long.';
    case 'auth/too-many-requests':
      return isBn
        ? 'অতিরিক্ত ভুল চেষ্টার কারণে সাময়িকভাবে ব্লক করা হয়েছে। কিছুক্ষণ পর চেষ্টা করুন।'
        : 'Too many failed attempts. Please wait a few minutes and try again.';
    case 'auth/user-disabled':
      return isBn
        ? 'এই অ্যাকাউন্টটি নিষ্ক্রিয় করা হয়েছে। সহায়তার জন্য যোগাযোগ করুন।'
        : 'This account has been disabled. Please contact support.';
    case 'auth/popup-closed-by-user':
      return isBn
        ? 'Google সাইন-ইন উইন্ডো বন্ধ হয়ে গেছে। আবার চেষ্টা করুন।'
        : 'Google sign-in popup was closed before finishing.';
    case 'auth/popup-blocked':
      return isBn
        ? 'ব্রাউজার পপআপ ব্লক করেছে। পপআপ অনুমতি দিয়ে আবার চেষ্টা করুন।'
        : 'Your browser blocked the Google sign-in popup. Allow popups and try again.';
    case 'auth/operation-not-allowed':
      return isBn
        ? 'Firebase কনসোলে এই সাইন-ইন পদ্ধতিটি এখনো চালু করা হয়নি।'
        : 'This sign-in provider is not enabled yet in Firebase Console.';
    case 'auth/unauthorized-domain':
      return isBn
        ? 'এই ডোমেইনটি Firebase Auth Authorized Domains তালিকায় যুক্ত নেই।'
        : 'This domain is not authorized in Firebase Authentication settings.';
    case 'auth/network-request-failed':
      return isBn
        ? 'নেটওয়ার্ক সমস্যা হয়েছে। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।'
        : 'Network error. Please check your internet connection and try again.';
    default:
      if (err instanceof Error && err.message.includes('operationType')) {
        return isBn
          ? 'ডাটাবেস অনুমতির সমস্যা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর চেষ্টা করুন।'
          : 'Unable to save user profile due to database permissions.';
      }
      return isBn
        ? 'সাইন-ইন সম্পন্ন করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।'
        : 'Authentication failed. Please try again.';
  }
}

function GoogleIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function LoginPage() {
  const { authReady, user, language, loginWithEmail, loginWithGoogle, sendPasswordReset, pushToast } = useApp();
  const navigate = useNavigate();
  const isBn = language === 'bn';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSending, setResetSending] = useState(false);
  const [resetMessage, setResetMessage] = useState('');
  const [resetError, setResetError] = useState('');

  if (authReady && user) {
    return <Navigate to={getDestinationByRole(user.role)} replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim().includes('@')) {
      setError(isBn ? 'সঠিক ইমেইল ঠিকানা লিখুন।' : 'Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError(isBn ? 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।' : 'Password must be at least 6 characters.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      const resolvedRole = await loginWithEmail(email, password);
      pushToast(isBn ? 'লগইন সফল হয়েছে' : 'Signed in successfully', 'success');
      navigate(getDestinationByRole(resolvedRole), { replace: true });
    } catch (err) {
      setError(formatAuthError(err, language));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setGoogleSubmitting(true);
    try {
      const resolvedRole = await loginWithGoogle();
      pushToast(isBn ? 'Google সাইন-ইন সফল হয়েছে' : 'Signed in with Google', 'success');
      navigate(getDestinationByRole(resolvedRole), { replace: true });
    } catch (err) {
      setError(formatAuthError(err, language));
    } finally {
      setGoogleSubmitting(false);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetEmail = (resetEmail || email).trim();
    if (!targetEmail.includes('@')) {
      setResetError(isBn ? 'পাসওয়ার্ড রিসেট করতে সঠিক ইমেইল লিখুন।' : 'Enter a valid email to reset password.');
      return;
    }
    setResetError('');
    setResetMessage('');
    setResetSending(true);
    try {
      await sendPasswordReset(targetEmail);
      setResetMessage(
        isBn
          ? `${targetEmail} ঠিকানায় পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে। ইনবক্স ও স্প্যাম ফোল্ডার দেখুন।`
          : `Password reset email sent to ${targetEmail}. Check your inbox and spam folder.`
      );
    } catch (err) {
      setResetError(formatAuthError(err, language));
    } finally {
      setResetSending(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10 sm:py-16">
      <PageMeta
        title={isBn ? 'লগইন | Aspire Scholar' : 'Login | Aspire Scholar'}
        description={
          isBn
            ? 'Aspire Scholar ড্যাশবোর্ডে প্রবেশ করতে আপনার ইমেইল অথবা Google অ্যাকাউন্ট দিয়ে লগইন করুন।'
            : 'Sign in with email or Google to access your Aspire Scholar dashboard.'
        }
      />

      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131F35] p-5 sm:p-7 shadow-xl">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-display">
          {isBn ? (
            <>
              <span className="text-[#F5B52E]">Aspire Scholar</span>-এ লগইন করুন
            </>
          ) : (
            <>
              Sign in to <span className="text-[#F5B52E]">Aspire Scholar</span>
            </>
          )}
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          {isBn
            ? 'আপনার কোর্স, মডেল টেস্ট এবং ড্যাশবোর্ডে প্রবেশ করুন।'
            : 'Access your courses, model tests, and personalized dashboard.'}
        </p>

        {/* Google Sign-In */}
        <button
          type="button"
          onClick={() => void handleGoogleSignIn()}
          disabled={submitting || googleSubmitting}
          className="mt-6 w-full inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0B1324] hover:bg-slate-100 dark:hover:bg-[#0F1A31] disabled:opacity-60 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer min-h-[44px]"
        >
          {googleSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <GoogleIcon />}
          <span>{isBn ? 'Google দিয়ে লগইন করুন' : 'Continue with Google'}</span>
        </button>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
          <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
          <span>{isBn ? 'অথবা ইমেইল দিয়ে' : 'or with email'}</span>
          <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-600 dark:text-rose-300 leading-relaxed"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="login-email"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {isBn ? 'ইমেইল ঠিকানা' : 'Email Address'}
            </label>
            <input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              placeholder={isBn ? 'name@example.com' : 'name@example.com'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1324] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5] min-h-[44px]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="login-password"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {isBn ? 'পাসওয়ার্ড' : 'Password'}
              </label>
              <button
                type="button"
                onClick={() => {
                  setForgotOpen((prev) => !prev);
                  if (!resetEmail && email) setResetEmail(email);
                  setResetError('');
                  setResetMessage('');
                }}
                className="text-xs font-medium text-[#176B9A] dark:text-[#20B8C5] hover:underline cursor-pointer"
              >
                {isBn ? 'পাসওয়ার্ড ভুলে গেছেন?' : 'Forgot password?'}
              </button>
            </div>
            <div className="relative">
              <input
                id="login-password"
                type={showPass ? 'text' : 'password'}
                required
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1324] px-3.5 py-2.5 pr-11 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5] min-h-[44px]"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={isBn ? 'পাসওয়ার্ড দেখুন/লুকান' : 'Toggle password visibility'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer p-1"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || googleSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 text-white py-2.5 px-4 text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            <span>{isBn ? 'লগইন করুন' : 'Sign In'}</span>
            {!submitting && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        {/* Forgot Password Panel */}
        {forgotOpen && (
          <form
            onSubmit={(e) => void handlePasswordReset(e)}
            className="mt-5 rounded-xl border border-[#20B8C5]/30 bg-slate-50 dark:bg-[#0B1324] p-4 space-y-3"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
              <KeyRound className="w-4 h-4 text-[#20B8C5]" />
              <span>{isBn ? 'পাসওয়ার্ড রিসেট ইমেইল পাঠান' : 'Send Password Reset Email'}</span>
            </div>

            {resetError && (
              <p className="text-xs text-rose-600 dark:text-rose-300 leading-relaxed">{resetError}</p>
            )}
            {resetMessage && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 leading-relaxed flex items-start gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{resetMessage}</span>
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                placeholder={isBn ? 'আপনার ইমেইল লিখুন' : 'Enter your account email'}
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                className="flex-1 rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-[#131F35] px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5] min-h-[40px]"
              />
              <button
                type="submit"
                disabled={resetSending}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#176B9A] hover:bg-[#135982] disabled:opacity-60 text-white px-3.5 py-2 text-xs font-semibold cursor-pointer whitespace-nowrap min-h-[40px]"
              >
                {resetSending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Mail className="w-3.5 h-3.5" />}
                <span>{isBn ? 'লিংক পাঠান' : 'Send Reset Link'}</span>
              </button>
            </div>
          </form>
        )}

        <p className="mt-6 pt-5 border-t border-slate-200 dark:border-white/10 text-xs text-slate-600 dark:text-slate-400 text-center">
          {isBn ? (
            <>
              <span className="text-[#F5B52E]">Aspire Scholar</span>-এ নতুন?
            </>
          ) : (
            <>
              New to <span className="text-[#F5B52E]">Aspire Scholar</span>?
            </>
          )}{' '}
          <Link to="/register" className="text-[#176B9A] dark:text-[#20B8C5] font-semibold hover:underline">
            {isBn ? 'নতুন অ্যাকাউন্ট খুলুন' : 'Create an account'}
          </Link>
        </p>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { authReady, user, language, signUpWithEmail, loginWithGoogle, pushToast } = useApp();
  const navigate = useNavigate();
  const isBn = language === 'bn';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (authReady && user) {
    return <Navigate to={getDestinationByRole(user.role)} replace />;
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError(isBn ? 'অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।' : 'Please enter your full name.');
      return;
    }
    if (!email.trim().includes('@')) {
      setError(isBn ? 'একটি সঠিক ইমেইল ঠিকানা লিখুন।' : 'Please enter a valid email address.');
      return;
    }
    const cleanDigits = phone.replace(/[^\d+]/g, '');
    if (cleanDigits.length < 6) {
      setError(isBn ? 'সঠিক ফোন নম্বর লিখুন (যেমন: 017XXXXXXXX)।' : 'Please enter a valid phone number.');
      return;
    }
    if (password.length < 6) {
      setError(
        isBn ? 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।' : 'Password must be at least 6 characters.'
      );
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      const assignedRole = await signUpWithEmail({ name, email, phone, password });
      pushToast(
        isBn ? 'অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে!' : 'Account created successfully!',
        'success'
      );
      navigate(getDestinationByRole(assignedRole), { replace: true });
    } catch (err) {
      setError(formatAuthError(err, language));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setError('');
    setGoogleSubmitting(true);
    try {
      const resolvedRole = await loginWithGoogle();
      pushToast(
        isBn ? 'Google দিয়ে অ্যাকাউন্ট চালু হয়েছে' : 'Signed in with Google',
        'success'
      );
      navigate(getDestinationByRole(resolvedRole), { replace: true });
    } catch (err) {
      setError(formatAuthError(err, language));
    } finally {
      setGoogleSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10 sm:py-14">
      <PageMeta
        title={isBn ? 'সাইন আপ | Aspire Scholar' : 'Sign Up | Aspire Scholar'}
        description={
          isBn
            ? 'Aspire Scholar-এ নতুন স্টুডেন্ট অ্যাকাউন্ট তৈরি করুন।'
            : 'Create your Aspire Scholar student account with email or Google.'
        }
      />

      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131F35] p-5 sm:p-7 shadow-xl">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-display">
          {isBn ? 'নতুন অ্যাকাউন্ট তৈরি করুন' : 'Create Your Account'}
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          {isBn
            ? 'নিবন্ধনের পর আপনার স্টুডেন্ট ড্যাশবোর্ড চালু হবে।'
            : 'Sign up to access your Student Dashboard, model tests, and courses.'}
        </p>

        {/* Google Sign-Up */}
        <button
          type="button"
          onClick={() => void handleGoogleSignUp()}
          disabled={submitting || googleSubmitting}
          className="mt-6 w-full inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0B1324] hover:bg-slate-100 dark:hover:bg-[#0F1A31] disabled:opacity-60 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer min-h-[44px]"
        >
          {googleSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <GoogleIcon />}
          <span>{isBn ? 'Google দিয়ে সাইন আপ করুন' : 'Sign up with Google'}</span>
        </button>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
          <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
          <span>{isBn ? 'অথবা ফর্ম পূরণ করুন' : 'or fill out the form'}</span>
          <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
        </div>

        <form onSubmit={(e) => void handleRegister(e)} className="space-y-4">
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-600 dark:text-rose-300 leading-relaxed"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="reg-name"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {isBn ? 'পূর্ণ নাম' : 'Full Name'}
            </label>
            <input
              id="reg-name"
              type="text"
              required
              autoComplete="name"
              placeholder={isBn ? 'যেমন: নাফিসা তাবাসসুম' : 'e.g., Nafisa Tabassum'}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1324] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5] min-h-[44px]"
            />
          </div>

          <div>
            <label
              htmlFor="reg-email"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {isBn ? 'ইমেইল ঠিকানা' : 'Email Address'}
            </label>
            <input
              id="reg-email"
              type="email"
              required
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1324] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5] min-h-[44px]"
            />
          </div>

          <div>
            <label
              htmlFor="reg-phone"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {isBn ? 'ফোন নম্বর' : 'Phone Number'}
            </label>
            <input
              id="reg-phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="017XXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1324] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#20B8C5] min-h-[44px]"
            />
          </div>

          <div>
            <label
              htmlFor="reg-password"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {isBn ? 'পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)' : 'Password (min 6 characters)'}
            </label>
            <div className="relative">
              <input
                id="reg-password"
                type={showPass ? 'text' : 'password'}
                required
                minLength={6}
                autoComplete="new-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1324] px-3.5 py-2.5 pr-11 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5] min-h-[44px]"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={isBn ? 'পাসওয়ার্ড দেখুন/লুকান' : 'Toggle password visibility'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer p-1"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || googleSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 text-white py-2.5 px-4 text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            <span>{isBn ? 'সাইন আপ করুন' : 'Create Student Account'}</span>
            {!submitting && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <p className="mt-6 pt-5 border-t border-slate-200 dark:border-white/10 text-xs text-slate-600 dark:text-slate-400 text-center">
          {isBn ? 'ইতিমধ্যে অ্যাকাউন্ট আছে?' : 'Already have an account?'}{' '}
          <Link to="/login" className="text-[#176B9A] dark:text-[#20B8C5] font-semibold hover:underline">
            {isBn ? 'লগইন করুন' : 'Sign in'}
          </Link>
        </p>
      </div>
    </div>
  );
}
