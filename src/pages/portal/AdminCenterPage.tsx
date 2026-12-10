import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ADMIN_ORDERS, ADMIN_STUDENTS } from '../../data/demoData';
import { TRACK_LABELS } from '../../data/translations';
import { StatCard } from '../../components/ui/Primitives';
import { AdminRoleManager } from '../../components/portal/AdminRoleManager';

export function AdminCenterPage() {
  const { pushToast } = useApp();
  const [search, setSearch] = useState('');
  const [students, setStudents] = useState(ADMIN_STUDENTS);

  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.batchCode.toLowerCase().includes(q)
    );
  }, [search, students]);

  const toggleSuspend = (id: string) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, status: s.status === 'Suspended' ? 'Active' : 'Suspended' } : s
      )
    );
    pushToast('Student account status updated (Demo)', 'info');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Super Admin Control Center</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Student operations, enrollment cohorts, payment gateway verification logs, and platform metrics.
        </p>
      </div>

      {/* Platform Analytics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Enrolled Students" value="3,140" subtext="+184 this month (Demo)" accentTone="cyan" />
        <StatCard label="Monthly Revenue (BDT)" value="৳14.2L" subtext="SSLCommerz · bKash · Nagad" accentTone="emerald" />
        <StatCard label="Exam Participation" value="91.4%" subtext="Weekly batch average" />
        <StatCard label="Pending Refund Requests" value="1" subtext="Requires verification" accentTone="violet" />
      </div>

      {/* Live Firestore Role Management */}
      <AdminRoleManager />

      {/* Student Directory Table */}
      <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Student Directory</h2>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, batch..."
              className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] pl-9 pr-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400">
                <th className="py-3 px-5 font-medium">Student</th>
                <th className="py-3 px-4 font-medium">Track / Batch</th>
                <th className="py-3 px-4 font-medium text-right">Completion</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-5 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/10">
              {filteredStudents.map((stu) => (
                <tr key={stu.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                  <td className="py-3.5 px-5">
                    <p className="font-medium text-slate-900 dark:text-white">{stu.name}</p>
                    <p className="text-xs text-slate-500">{stu.email}</p>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-300">
                    {TRACK_LABELS[stu.track].shortEn} · <span className="font-mono">{stu.batchCode}</span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-white">
                    {stu.completionPercent}%
                  </td>
                  <td className="py-3.5 px-4 text-xs font-semibold">
                    <span
                      className={
                        stu.status === 'Active'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : stu.status === 'Pending'
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }
                    >
                      {stu.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleSuspend(stu.id)}
                      className="text-xs font-medium text-[#176B9A] dark:text-[#20B8C5] hover:underline cursor-pointer"
                    >
                      {stu.status === 'Suspended' ? 'Reactivate' : 'Suspend'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Orders & Payment Gateway Log */}
      <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Recent Orders & Payment Gateway Audit
          </h2>
          <span className="text-xs text-slate-500">Demo Transaction Log</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400">
                <th className="py-3 px-5 font-medium">Order Ref</th>
                <th className="py-3 px-4 font-medium">Student & Course</th>
                <th className="py-3 px-4 font-medium">Gateway</th>
                <th className="py-3 px-4 font-medium text-right">Amount</th>
                <th className="py-3 px-5 font-medium text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/10">
              {ADMIN_ORDERS.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                  <td className="py-3.5 px-5 font-mono text-xs text-slate-700 dark:text-slate-300">{ord.id}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-medium text-slate-900 dark:text-white">{ord.studentName}</p>
                    <p className="text-xs text-slate-500 truncate max-w-xs">{ord.courseTitle}</p>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-300">{ord.gateway}</td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-white">
                    ৳{ord.amountBdt.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-5 text-right text-xs font-semibold">
                    <span
                      className={
                        ord.status === 'Verified'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : ord.status === 'Pending'
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }
                    >
                      {ord.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
