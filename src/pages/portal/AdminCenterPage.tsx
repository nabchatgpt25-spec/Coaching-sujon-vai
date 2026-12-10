import React from 'react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/ui/Primitives';
import { AdminRoleManager } from '../../components/portal/AdminRoleManager';
import { AdminEnrollmentManager } from '../../components/portal/AdminEnrollmentManager';
import { AdminCourseManager } from '../../components/portal/AdminCourseManager';

export function AdminCenterPage() {
  const { language, courses, user } = useApp();
  const isBn = language === 'bn';

  const publishedCount = courses.filter((c) => c.isPublished).length;
  const draftCount = courses.length - publishedCount;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          {isBn ? 'অ্যাডমিন কন্ট্রোল সেন্টার' : 'Admin Control Center'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          {isBn
            ? 'শিক্ষার্থী এনরোলমেন্ট, কোর্স ও ভিডিও লেসন এবং ব্যবহারকারীর রোল পরিচালনা করুন।'
            : 'Manage student course enrollments, Firestore courses & video lessons, and user roles.'}
        </p>
      </div>

      {/* Live Firestore Platform Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label={isBn ? 'মোট কোর্স' : 'Total Courses'}
          value={courses.length}
          subtext={isBn ? 'Firestore ডাটাবেজ' : 'Stored in Firestore'}
          accentTone="cyan"
        />
        <StatCard
          label={isBn ? 'প্রকাশিত কোর্স' : 'Published Courses'}
          value={publishedCount}
          subtext={isBn ? 'ক্যাটালগে দৃশ্যমান' : 'Visible in catalog'}
          accentTone="emerald"
        />
        <StatCard
          label={isBn ? 'ড্রাফট কোর্স' : 'Draft Courses'}
          value={draftCount}
          subtext={isBn ? 'শুধুমাত্র স্টাফদের জন্য' : 'Staff-only visibility'}
        />
        <StatCard
          label={isBn ? 'বর্তমান ভূমিকা' : 'Active Role'}
          value={(user?.role ?? 'admin').toUpperCase()}
          subtext={user?.email ?? ''}
          accentTone="violet"
        />
      </div>

      {/* Search Student by Email/Phone & Enroll / Unenroll */}
      <AdminEnrollmentManager />

      {/* Manage Courses & Lessons in Firestore */}
      <AdminCourseManager />

      {/* Manage User Roles */}
      <AdminRoleManager />
    </div>
  );
}
