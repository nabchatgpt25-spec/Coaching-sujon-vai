import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  COURSES,
  DEMO_USERS,
  EXAM_RESULTS_HISTORY,
  INITIAL_STUDY_TASKS,
} from '../data/demoData';
import { UI_COPY } from '../data/translations';
import {
  ExamResultSummary,
  LanguageCode,
  StudyTask,
  UserProfile,
  UserRole,
} from '../types/eduverse';

type ThemeMode = 'dark' | 'light';

interface ToastItem {
  id: string;
  title: string;
  tone: 'info' | 'success' | 'warning';
}

interface NotificationPrefs {
  examReminders: boolean;
  liveAlerts: boolean;
}

type StudentProfileUpdates = Partial<
  Pick<
    UserProfile,
    'name' | 'email' | 'mobile' | 'institution' | 'targetTrack' | 'targetYear' | 'hidePublicRank'
  >
>;

interface AppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  language: LanguageCode;
  toggleLanguage: () => void;
  copy: (typeof UI_COPY)['en'];
  role: UserRole;
  switchRole: (nextRole: UserRole) => void;
  user: UserProfile;
  updateStudentProfile: (updates: StudentProfileUpdates, toastMessage?: string) => void;
  notificationPrefs: NotificationPrefs;
  updateNotificationPrefs: (prefs: Partial<NotificationPrefs>) => void;
  enrolledCourseIds: string[];
  enrollInCourse: (courseId: string) => void;
  completedLessonIds: string[];
  toggleLessonComplete: (lessonId: string) => void;
  bookmarkedLessonIds: string[];
  toggleLessonBookmark: (lessonId: string) => void;
  studyTasks: StudyTask[];
  toggleStudyTask: (taskId: string) => void;
  addStudyTask: (title: string, subjectEn: string, subjectBn: string, durationMinutes: number) => void;
  examResults: ExamResultSummary[];
  recordDemoExamResult: (result: ExamResultSummary) => void;
  toasts: ToastItem[];
  pushToast: (title: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
}

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStoredValue(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore storage errors
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('eduverse_theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [language, setLanguage] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('eduverse_lang');
      return saved === 'en' ? 'en' : 'bn';
    } catch {
      return 'bn';
    }
  });

  const [role, setRole] = useState<UserRole>(() => {
    try {
      const saved = localStorage.getItem('eduverse_demo_role');
      return saved === 'teacher' || saved === 'admin' ? saved : 'student';
    } catch {
      return 'student';
    }
  });

  const [studentOverrides, setStudentOverrides] = useState<StudentProfileUpdates>(() =>
    readStoredJson<StudentProfileUpdates>('eduverse_student_profile', {})
  );

  const [notificationPrefs, setNotificationPrefs] = useState<NotificationPrefs>(() =>
    readStoredJson<NotificationPrefs>('eduverse_notif_prefs', {
      examReminders: true,
      liveAlerts: true,
    })
  );

  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>(() =>
    readStoredJson<string[]>('eduverse_enrolled_courses', ['eng-buet-26', 'hsc-26-foundation'])
  );

  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(() =>
    readStoredJson<string[]>('eduverse_completed_lessons', ['les_101', 'les_201'])
  );

  const [bookmarkedLessonIds, setBookmarkedLessonIds] = useState<string[]>(() =>
    readStoredJson<string[]>('eduverse_bookmarked_lessons', [])
  );

  const [studyTasks, setStudyTasks] = useState<StudyTask[]>(() =>
    readStoredJson<StudyTask[]>('eduverse_study_tasks', INITIAL_STUDY_TASKS)
  );

  const [examResults, setExamResults] = useState<ExamResultSummary[]>(() =>
    readStoredJson<ExamResultSummary[]>('eduverse_exam_results', EXAM_RESULTS_HISTORY)
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('eduverse_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem('eduverse_lang', language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    writeStoredValue('eduverse_demo_role', role);
  }, [role]);

  useEffect(() => {
    writeStoredValue('eduverse_student_profile', JSON.stringify(studentOverrides));
  }, [studentOverrides]);

  useEffect(() => {
    writeStoredValue('eduverse_notif_prefs', JSON.stringify(notificationPrefs));
  }, [notificationPrefs]);

  useEffect(() => {
    writeStoredValue('eduverse_enrolled_courses', JSON.stringify(enrolledCourseIds));
  }, [enrolledCourseIds]);

  useEffect(() => {
    writeStoredValue('eduverse_completed_lessons', JSON.stringify(completedLessonIds));
  }, [completedLessonIds]);

  useEffect(() => {
    writeStoredValue('eduverse_bookmarked_lessons', JSON.stringify(bookmarkedLessonIds));
  }, [bookmarkedLessonIds]);

  useEffect(() => {
    writeStoredValue('eduverse_study_tasks', JSON.stringify(studyTasks));
  }, [studyTasks]);

  useEffect(() => {
    writeStoredValue('eduverse_exam_results', JSON.stringify(examResults));
  }, [examResults]);

  const pushToast = (title: string, tone: ToastItem['tone'] = 'info') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const next = prev === 'en' ? 'bn' : 'en';
      pushToast(next === 'bn' ? 'ভাষা বাংলায় পরিবর্তন করা হয়েছে' : 'Language switched to English', 'info');
      return next;
    });
  };

  const switchRole = (nextRole: UserRole) => {
    setRole(nextRole);
    const label = nextRole === 'student' ? 'Student' : nextRole === 'teacher' ? 'Teacher' : 'Super Admin';
    pushToast(`Demo workspace switched to ${label}`, 'info');
  };

  const updateStudentProfile = (updates: StudentProfileUpdates, toastMessage?: string) => {
    setStudentOverrides((prev) => ({ ...prev, ...updates }));
    if (toastMessage) {
      pushToast(toastMessage, 'success');
    }
  };

  const updateNotificationPrefs = (prefs: Partial<NotificationPrefs>) => {
    setNotificationPrefs((prev) => ({ ...prev, ...prefs }));
  };

  const enrollInCourse = (courseId: string) => {
    if (enrolledCourseIds.includes(courseId)) {
      pushToast('Already active in your Demo Enrolled Courses', 'info');
      return;
    }
    const course = COURSES.find((c) => c.id === courseId);
    setEnrolledCourseIds((prev) => [...prev, courseId]);
    pushToast(`Demo enrollment unlocked: ${course?.title ?? 'Course'}`, 'success');
  };

  const toggleLessonComplete = (lessonId: string) => {
    setCompletedLessonIds((prev) => {
      const exists = prev.includes(lessonId);
      const next = exists ? prev.filter((id) => id !== lessonId) : [...prev, lessonId];
      pushToast(exists ? 'Lesson marked as in progress' : 'Lesson marked complete', 'success');
      return next;
    });
  };

  const toggleLessonBookmark = (lessonId: string) => {
    setBookmarkedLessonIds((prev) => {
      const exists = prev.includes(lessonId);
      const next = exists ? prev.filter((id) => id !== lessonId) : [...prev, lessonId];
      pushToast(exists ? 'Removed lesson bookmark' : 'Lesson bookmarked', 'success');
      return next;
    });
  };

  const toggleStudyTask = (taskId: string) => {
    setStudyTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task))
    );
  };

  const addStudyTask = (title: string, subjectEn: string, subjectBn: string, durationMinutes: number) => {
    const newTask: StudyTask = {
      id: `tsk_${Date.now()}`,
      title,
      subjectEn,
      subjectBn,
      dueLabel: 'Scheduled Today',
      durationMinutes,
      priority: 'medium',
      completed: false,
      type: 'revision',
    };
    setStudyTasks((prev) => [newTask, ...prev]);
    pushToast('Study task added to planner', 'success');
  };

  const recordDemoExamResult = (result: ExamResultSummary) => {
    setExamResults((prev) => [result, ...prev]);
    pushToast(`Demo exam submitted · Score ${result.score}/${result.totalMarks}`, 'success');
  };

  const activeUser: UserProfile =
    role === 'student' ? { ...DEMO_USERS.student, ...studentOverrides } : DEMO_USERS[role];

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        language,
        toggleLanguage,
        copy: UI_COPY[language],
        role,
        switchRole,
        user: activeUser,
        updateStudentProfile,
        notificationPrefs,
        updateNotificationPrefs,
        enrolledCourseIds,
        enrollInCourse,
        completedLessonIds,
        toggleLessonComplete,
        bookmarkedLessonIds,
        toggleLessonBookmark,
        studyTasks,
        toggleStudyTask,
        addStudyTask,
        examResults,
        recordDemoExamResult,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
