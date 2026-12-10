import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { COURSES } from '../../data/demoData';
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
  const { user, enrolledCourseIds, updateStudentProfile } = useApp();
  const [name, setName] = useState(user.name);
  const [mobile, setMobile] = useState(user.mobile);
  const [institution, setInstitution] = useState(user.institution);
  const [track, setTrack] = useState<AcademicTrack>(user.targetTrack);
  const [targetYear, setTargetYear] = useState(user.targetYear);

  useEffect(() => {
    setName(user.name);
    setMobile(user.mobile);
    setInstitution(user.institution);
    setTrack(user.targetTrack);
    setTargetYear(user.targetYear);
  }, [user.name, user.mobile, user.institution, user.targetTrack, user.targetYear]);

  const enrolledCourses = COURSES.filter((c) => enrolledCourseIds.includes(c.id));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateStudentProfile(
      {
        name: name.trim() || user.name,
        mobile: mobile.trim() || user.mobile,
        institution: institution.trim() || user.institution,
        targetTrack: track,
        targetYear,
      },
      'Demo profile changes saved locally'
    );
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        title="My Student Profile"
        subtitle="Academic identity, target examination track, and enrollment history"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Summary & Enrollment History */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar name={name} src={user.avatarUrl} size="lg" />
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white truncate">{name}</h2>
                <p className="text-xs text-slate-500 truncate">{user.email}</p>
                <div className="mt-1.5">
                  <Badge tone="cyan">{TRACK_LABELS[track].shortEn} · {targetYear}</Badge>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
              <CircularProgress value={user.profileCompletion} label="Profile Readiness" />
            </div>
          </Card>

          <Card className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Enrollment History</h3>
            <div className="space-y-2.5">
              {enrolledCourses.map((c) => (
                <div
                  key={c.id}
                  className="rounded-lg border border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-[#101827] p-3"
                >
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">{c.title}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500 font-mono">
                    Batch {c.batchCode} · Active (Demo)
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right: Editable Academic Details */}
        <Card padding="p-6" className="lg:col-span-8">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-5">
            Academic & Contact Information
          </h3>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
              <Input label="Mobile Number" value={mobile} onChange={(e) => setMobile(e.target.value)} />
            </div>

            <Input
              label="School / College Institution"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Target Admission Track"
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
                label="Target Exam Year"
                value={targetYear}
                onChange={(e) => setTargetYear(e.target.value)}
                options={[
                  { value: '2026', label: '2026' },
                  { value: '2027', label: '2027' },
                  { value: '2028', label: '2028' },
                ]}
              />
            </div>

            <div className="pt-3 flex items-center justify-between gap-4 border-t border-slate-100 dark:border-white/10">
              <p className="text-xs text-slate-500">
                Parent / Guardian portal linking will require explicit student consent in Phase 13.
              </p>
              <PrimaryButton type="submit">Save Profile (Demo)</PrimaryButton>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
