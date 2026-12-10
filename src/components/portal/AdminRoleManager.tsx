import React, { useCallback, useEffect, useState } from 'react';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { RefreshCw, ShieldCheck } from 'lucide-react';
import { FirestoreUserRecord, useApp } from '../../context/AppContext';
import { OperationType, db, handleFirestoreError } from '../../firebase';
import { UserRole } from '../../types/eduverse';

export function AdminRoleManager() {
  const { user, language, updateUserRoleByAdmin } = useApp();
  const isBn = language === 'bn';

  const [usersList, setUsersList] = useState<FirestoreUserRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [savingUid, setSavingUid] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const loadUsers = useCallback(async () => {
    if (!user || user.role !== 'admin') return;
    setLoading(true);
    try {
      const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'), limit(50));
      const snap = await getDocs(q);
      const rows: FirestoreUserRecord[] = snap.docs.map((d) => {
        const data = d.data() as Partial<FirestoreUserRecord>;
        return {
          uid: data.uid ?? d.id,
          name: data.name ?? 'Unnamed',
          email: data.email ?? '',
          phone: data.phone ?? '',
          role:
            data.role === 'admin' || data.role === 'teacher' ? data.role : 'student',
        };
      });
      setUsersList(rows);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'users');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  if (!user || user.role !== 'admin') return null;

  const filtered = usersList.filter((u) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.phone.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q)
    );
  });

  const handleRoleChange = async (targetUid: string, nextRole: UserRole) => {
    setSavingUid(targetUid);
    try {
      await updateUserRoleByAdmin(targetUid, nextRole);
      setUsersList((prev) =>
        prev.map((row) => (row.uid === targetUid ? { ...row, role: nextRole } : row))
      );
    } finally {
      setSavingUid(null);
    }
  };

  return (
    <div className="rounded-xl border border-[#20B8C5]/30 bg-white dark:bg-[#101827] overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#F97316]" />
            <span>
              {isBn ? 'ব্যবহারকারী ও রোল ব্যবস্থাপনা (Admin)' : 'User Role Management (Firestore)'}
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {isBn
              ? 'নিবন্ধিত শিক্ষার্থীদের শিক্ষক (Teacher) বা অ্যাডমিন (Admin) রোলে উন্নীত করুন।'
              : 'Promote registered accounts between Student, Teacher, and Admin roles.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isBn ? 'নাম, ইমেইল বা ফোন খুঁজুন...' : 'Search name, email, phone...'}
            className="w-full sm:w-56 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
          />
          <button
            type="button"
            onClick={() => void loadUsers()}
            disabled={loading}
            aria-label={isBn ? 'তালিকা রিফ্রেশ করুন' : 'Refresh user list'}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400">
              <th className="py-3 px-5 font-medium">{isBn ? 'নাম ও ইমেইল' : 'User'}</th>
              <th className="py-3 px-4 font-medium">{isBn ? 'ফোন' : 'Phone'}</th>
              <th className="py-3 px-4 font-medium">{isBn ? 'বর্তমান রোল' : 'Current Role'}</th>
              <th className="py-3 px-5 font-medium text-right">{isBn ? 'রোল পরিবর্তন' : 'Assign Role'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/10">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-6 text-center text-slate-500">
                  {loading
                    ? isBn
                      ? 'লোড হচ্ছে...'
                      : 'Loading users...'
                    : isBn
                    ? 'কোনো নিবন্ধিত ব্যবহারকারী পাওয়া যায়নি।'
                    : 'No matching users found.'}
                </td>
              </tr>
            ) : (
              filtered.map((row) => {
                const isSelf = row.uid === user.uid;
                return (
                  <tr key={row.uid} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                    <td className="py-3 px-5">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {row.name} {isSelf ? (isBn ? '(আপনি)' : '(You)') : ''}
                      </p>
                      <p className="text-slate-500">{row.email}</p>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600 dark:text-slate-300">
                      {row.phone || '—'}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                          row.role === 'admin'
                            ? 'bg-[#F97316]/15 text-[#F97316]'
                            : row.role === 'teacher'
                            ? 'bg-[#20B8C5]/15 text-[#176B9A] dark:text-[#20B8C5]'
                            : 'bg-slate-200/70 dark:bg-white/10 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {row.role}
                      </span>
                    </td>
                    <td className="py-3 px-5 text-right">
                      <select
                        aria-label={`Role for ${row.name}`}
                        disabled={isSelf || savingUid === row.uid}
                        value={row.role}
                        onChange={(e) => void handleRoleChange(row.uid, e.target.value as UserRole)}
                        className="rounded-lg border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0B1120] px-2.5 py-1.5 text-xs text-slate-900 dark:text-white disabled:opacity-50"
                      >
                        <option value="student">student</option>
                        <option value="teacher">teacher</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
