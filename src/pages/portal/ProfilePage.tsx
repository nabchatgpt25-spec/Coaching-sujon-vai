import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { TRACK_LABELS } from '../../data/translations';
import {
  Avatar,
  Badge,
  Card,
  CircularProgress,
  Input,
  PrimaryButton,
  SectionHeader,
  Select,
} from '../../components/ui';
import { AcademicTrack } from '../../types/eduverse';

export function ProfilePage() {
  const { user, language, courses, enrolledCourseIds, updateStudentProfile } = useApp();
  const isBn = language === 'bn';

  const [name, setName] = useState(user?.name ?? '');
  const [mobile, setMobile] = useState(user?.phone ?? user?.mobile ?? '');
  const [institution, setInstitution] = useState(user?.institution ?? '');
  const [track, setTrack] = useState<AcademicTrack>(user?.targetTrack ?? 'engineering');
  const [targetYear, setTargetYear] = useState(user?.targetYear ?? '2026');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setName(user.name);
    setMobile(user.phone || user.mobile);
    setInstitution(user.institution);
    setTrack(user.targetTrack);
    setTargetYear(user.targetYear);
  }, [user]);

  if (!user) return null;

  const enrolledCourses = courses.filter((c) => enrolledCourseIds.includes(c.id));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateStudentProfile(
        {
          name: name.trim() || user.name,
          phone: mobile.trim(),
          institution: institution.trim(),
          targetTrack: track,
          targetYear,
        },
        isBn ? 'প্রোফাইল সফলভাবে সংরক্ষণ করা হয়েছে' : 'Profile saved to your account'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        title={isBn ? 'আমার প্রোফাইল' : 'My Profile'}
        subtitle={
          isBn
            ? 'ব্যক্তিগত তথ্য, লক্ষ্য নির্ধারিত ভর্তি ট্র্যাক ও অ্যাকাউন্টের ভূমিকা'
            : 'Academic identity, target examination track, and account details'
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Summary & Enrollment History */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar name={name || user.name} src={user.avatarUrl} size="lg" />
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white truncate">
                  {name || user.name}
                </h2>
                <p className="text-xs text-slate-500 truncate">{user.email}</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <Badge tone="cyan">
                    {TRACK_LABELS[track].shortEn} · {targetYear}
                  </Badge>
                  <Badge tone={user.role === 'admin' ? 'amber' : user.role === 'teacher' ? 'violet' : 'emerald'}>
                    {user.role.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
              <CircularProgress
                value={user.profileCompletion}
                label={isBn ? 'প্রোফাইল সম্পন্নতা' : 'Profile Readiness'}
              />
            </div>
          </Card>

          <Card className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              {isBn ? 'আমার এনরোলকৃত কোর্সসমূহ' : 'Enrolled Courses'}
            </h3>
            {enrolledCourses.length === 0 ? (
              <div className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
                <p>
                  {isBn
                    ? 'আপনি এখনো কোনো কোর্সে ভর্তি হননি।'
                    : 'You are not enrolled in any course yet.'}
                </p>
                <Link
                  to="/courses"
                  className="inline-block font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline"
                >
                  {isBn ? 'কোর্সসমূহ দেখুন →' : 'Browse courses →'}
                </Link>
              </div>
            ) : (
              <div className="space-y-2.5">
                {enrolledCourses.map((c) => (
                  <Link
                    key={c.id}
                    to={`/courses/${c.id}`}
                    className="block rounded-lg border border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-[#101827] p-3 hover:border-[#20B8C5]/50 transition-colors"
                  >
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      {isBn && c.titleBn ? c.titleBn : c.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 font-mono">
                      {c.category} · {c.price === 0 ? 'Free' : `৳${c.price.toLocaleString()}`}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Right: Editable Academic Details */}
        <Card padding="p-6" className="lg:col-span-8">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-5">
            {isBn ? 'শিক্ষাগত ও যোগাযোগের তথ্য' : 'Academic & Contact Information'}
          </h3>
          <form onSubmit={(e) => void handleSave(e)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label={isBn ? 'পূর্ণ নাম' : 'Full Name'}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input
                label={isBn ? 'মোবাইল নম্বর' : 'Phone Number'}
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            </div>

            <Input
              label={isBn ? 'স্কুল / কলেজের নাম' : 'School / College Institution'}
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder={isBn ? 'যেমন: নটর ডেম কলেজ' : 'e.g., Notre Dame College'}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label={isBn ? 'লক্ষ্য নির্ধারিত ট্র্যাক' : 'Target Admission Track'}
                value={track}
                onChange={(e) => setTrack(e.target.value as AcademicTrack)}
                options={[
                  { value: 'engineering', label: 'Engineering (BUET / CKRUET)' },
                  { value: 'medical', label: 'Medical & Dental (DMC / DGME)' },
                  { value: 'university', label: 'University (DU Ka / GST)' },
                  { value: 'hsc', label: 'HSC Academic Science' },
                ]}
              />
              <Select
                label={isBn ? 'পরীক্ষার সাল' : 'Target Exam Year'}
                value={targetYear}
                onChange={(e) => setTargetYear(e.target.value)}
                options={[
                  { value: '2026', label: '2026' },
                  { value: '2027', label: '2027' },
                  { value: '2028', label: '2028' },
                ]}
              />
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 dark:border-white/10">
              <p className="text-xs text-slate-500">
                {isBn
                  ? 'অ্যাকাউন্ট রোল (Student / Teacher / Admin) কেবল অ্যাডমিন পরিবর্তন করতে পারবেন।'
                  : 'Account role changes are restricted to administrators.'}
              </p>
              <PrimaryButton type="submit" disabled={saving}>
                {saving
                  ? isBn
                    ? 'সংরক্ষণ হচ্ছে...'
                    : 'Saving...'
                  : isBn
                  ? 'প্রোফাইল সংরক্ষণ করুন'
                  : 'Save Profile'}
              </PrimaryButton>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
