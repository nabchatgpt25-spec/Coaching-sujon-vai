import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, PrimaryButton, SectionHeader, SegmentedTabs } from '../../components/ui';

export function SettingsPage() {
  const {
    theme,
    toggleTheme,
    language,
    toggleLanguage,
    user,
    updateStudentProfile,
    notificationPrefs,
    updateNotificationPrefs,
    pushToast,
  } = useApp();

  return (
    <div className="space-y-8 max-w-4xl">
      <SectionHeader
        title="Workspace Settings"
        subtitle="Customize theme appearance, language labels, notification alerts, and leaderboard privacy"
      />

      <Card className="divide-y divide-slate-100 dark:divide-white/10" padding="p-0">
        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Color Theme</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Switch between Midnight Navy dark mode (#101827) and Crisp Light mode (#F5F7FB).
            </p>
          </div>
          <SegmentedTabs<'dark' | 'light'>
            ariaLabel="Theme preference"
            value={theme}
            onChange={(next) => {
              if (next !== theme) toggleTheme();
            }}
            options={[
              { value: 'dark', label: 'Dark Navy' },
              { value: 'light', label: 'Crisp Light' },
            ]}
          />
        </div>

        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Language & Subject Labels</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Display English academic terms or switch subject titles to বাংলা.
            </p>
          </div>
          <SegmentedTabs<'en' | 'bn'>
            ariaLabel="Language preference"
            value={language}
            onChange={(next) => {
              if (next !== language) toggleLanguage();
            }}
            options={[
              { value: 'en', label: 'English' },
              { value: 'bn', label: 'বাংলা' },
            ]}
          />
        </div>

        <div className="p-5 space-y-4">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Notification & Privacy Controls</p>

          {[
            {
              label: 'Upcoming examination & model test reminders',
              checked: notificationPrefs.examReminders,
              onToggle: () => updateNotificationPrefs({ examReminders: !notificationPrefs.examReminders }),
            },
            {
              label: 'Live class start alerts and teacher announcements',
              checked: notificationPrefs.liveAlerts,
              onToggle: () => updateNotificationPrefs({ liveAlerts: !notificationPrefs.liveAlerts }),
            },
            {
              label: 'Hide my name from public batch leaderboards',
              checked: Boolean(user?.hidePublicRank),
              onToggle: () => void updateStudentProfile({ hidePublicRank: !user?.hidePublicRank }),
            },
          ].map((item) => (
            <label key={item.label} className="flex items-center justify-between gap-4 cursor-pointer">
              <span className="text-sm text-slate-700 dark:text-slate-300">{item.label}</span>
              <input
                type="checkbox"
                checked={item.checked}
                onChange={item.onToggle}
                className="w-4 h-4 accent-[#176B9A] rounded cursor-pointer"
              />
            </label>
          ))}
        </div>

        <div className="p-5 flex items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            Privacy settings sync to your account; theme &amp; notification toggles save in this browser.
          </p>
          <PrimaryButton onClick={() => pushToast('Settings preferences saved', 'success')}>
            Save Preferences
          </PrimaryButton>
        </div>
      </Card>
    </div>
  );
}
