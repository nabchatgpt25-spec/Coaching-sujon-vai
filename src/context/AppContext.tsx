import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  User as FirebaseUser,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { UI_COPY } from '../data/translations';
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../firebase';
import {
  createEnrollmentRequest,
  fetchAllCoursesForStaff,
  fetchEnrolledCoursesByIds,
  fetchPublishedCourses,
} from '../services/courseService';
import {
  AcademicTrack,
  ExamResultSummary,
  FirestoreCourse,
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

export interface FirestoreUserRecord {
  uid: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  createdAt?: unknown;
  institution?: string;
  targetTrack?: AcademicTrack;
  targetYear?: string;
  hidePublicRank?: boolean;
}

type ProfileUpdates = Partial<
  Pick<
    UserProfile,
    'name' | 'phone' | 'mobile' | 'institution' | 'targetTrack' | 'targetYear' | 'hidePublicRank'
  >
>;

interface SignUpPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
}

interface AppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  language: LanguageCode;
  toggleLanguage: () => void;
  changeLanguage: (next: LanguageCode) => void;
  copy: (typeof UI_COPY)['en'];
  authReady: boolean;
  firebaseUser: FirebaseUser | null;
  role: UserRole | null;
  user: UserProfile | null;
  signUpWithEmail: (payload: SignUpPayload) => Promise<UserRole>;
  loginWithEmail: (email: string, password: string) => Promise<UserRole>;
  loginWithGoogle: () => Promise<UserRole>;
  sendPasswordReset: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  updateStudentProfile: (updates: ProfileUpdates, toastMessage?: string) => Promise<void>;
  updateUserRoleByAdmin: (targetUid: string, nextRole: UserRole) => Promise<void>;
  notificationPrefs: NotificationPrefs;
  updateNotificationPrefs: (prefs: Partial<NotificationPrefs>) => void;
  courses: FirestoreCourse[];
  coursesLoading: boolean;
  refreshCourses: () => Promise<void>;
  enrolledCourseIds: string[];
  enrollmentsLoading: boolean;
  pendingRequestCourseIds: string[];
  enrollmentRequestsLoading: boolean;
  requestCourseEnrollment: (course: FirestoreCourse) => Promise<void>;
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

function normalizeRole(raw: unknown): UserRole {
  if (raw === 'teacher' || raw === 'admin') return raw;
  return 'student';
}

function normalizeTrack(raw: unknown): AcademicTrack {
  if (raw === 'medical' || raw === 'engineering' || raw === 'university' || raw === 'hsc') {
    return raw;
  }
  return 'engineering';
}

function buildUserProfile(fbUser: FirebaseUser, data: Partial<FirestoreUserRecord>): UserProfile {
  const name =
    (typeof data.name === 'string' && data.name.trim()) ||
    fbUser.displayName?.trim() ||
    fbUser.email?.split('@')[0] ||
    'Student';
  const email = (typeof data.email === 'string' && data.email) || fbUser.email || '';
  const phone = (typeof data.phone === 'string' && data.phone) || fbUser.phoneNumber || '';
  const institution = typeof data.institution === 'string' ? data.institution : '';
  const targetTrack = normalizeTrack(data.targetTrack);
  const targetYear = typeof data.targetYear === 'string' && data.targetYear ? data.targetYear : '2026';
  const role = normalizeRole(data.role);

  let completion = 40;
  if (name) completion += 15;
  if (email) completion += 15;
  if (phone) completion += 15;
  if (institution) completion += 15;

  return {
    id: fbUser.uid,
    uid: fbUser.uid,
    name,
    email,
    role,
    phone,
    mobile: phone,
    createdAt: data.createdAt,
    targetTrack,
    targetYear,
    institution,
    avatarUrl: fbUser.photoURL ?? undefined,
    profileCompletion: Math.min(100, completion),
    studyStreakDays: 0,
    dailyGoalMinutes: 180,
    todayStudiedMinutes: 0,
    learningPoints: 0,
    hidePublicRank: Boolean(data.hidePublicRank),
  };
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

  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);

  // Prevents snapshot race condition during initial signup / Google first-login document creation
  const creatingUserDocUidRef = useRef<string | null>(null);

  const [notificationPrefs, setNotificationPrefs] = useState<NotificationPrefs>(() =>
    readStoredJson<NotificationPrefs>('eduverse_notif_prefs', {
      examReminders: true,
      liveAlerts: true,
    })
  );

  const [courses, setCourses] = useState<FirestoreCourse[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>([]);
  const [enrollmentsLoading, setEnrollmentsLoading] = useState(false);
  const [pendingRequestCourseIds, setPendingRequestCourseIds] = useState<string[]>([]);
  const [enrollmentRequestsLoading, setEnrollmentRequestsLoading] = useState(false);

  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [bookmarkedLessonIds, setBookmarkedLessonIds] = useState<string[]>([]);
  const [studyTasks, setStudyTasks] = useState<StudyTask[]>([]);
  const [examResults, setExamResults] = useState<ExamResultSummary[]>([]);

  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Purge all legacy fake auth/enrollment/progress/demo workspace keys from browser storage
  useEffect(() => {
    const legacyKeys = [
      'eduverse_enrolled_courses',
      'eduverse_user',
      'eduverse_role',
      'eduverse_session',
      'eduverse_demo_user',
      'eduverse_completed_lessons',
      'eduverse_bookmarked_lessons',
      'eduverse_study_tasks',
      'eduverse_exam_results',
    ];
    for (const key of legacyKeys) {
      try {
        localStorage.removeItem(key);
      } catch {
        // ignore storage errors
      }
      try {
        sessionStorage.removeItem(key);
      } catch {
        // ignore storage errors
      }
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    writeStoredValue('eduverse_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    writeStoredValue('eduverse_lang', language);
  }, [language]);

  useEffect(() => {
    writeStoredValue('eduverse_notif_prefs', JSON.stringify(notificationPrefs));
  }, [notificationPrefs]);

  // Real Firebase Auth listener + live Firestore user document sync
  useEffect(() => {
    let unsubUserDoc: (() => void) | null = null;

    const unsubAuth = onAuthStateChanged(auth, (nextFbUser) => {
      if (unsubUserDoc) {
        unsubUserDoc();
        unsubUserDoc = null;
      }

      setFirebaseUser(nextFbUser);

      if (!nextFbUser) {
        setUser(null);
        setCompletedLessonIds([]);
        setBookmarkedLessonIds([]);
        setStudyTasks([]);
        setExamResults([]);
        setAuthReady(true);
        return;
      }

      const userPath = `users/${nextFbUser.uid}`;
      const userRef = doc(db, 'users', nextFbUser.uid);

      unsubUserDoc = onSnapshot(
        userRef,
        (snapshot) => {
          if (snapshot.exists()) {
            const data = snapshot.data() as Partial<FirestoreUserRecord>;
            setUser(buildUserProfile(nextFbUser, data));
            setAuthReady(true);
          } else if (creatingUserDocUidRef.current === nextFbUser.uid) {
            // Signup / Google sign-in is writing the document right now; wait for snapshot update
            setUser(buildUserProfile(nextFbUser, { role: 'student' }));
          } else {
            // Fallback: Auth account exists without a Firestore profile yet
            setUser(buildUserProfile(nextFbUser, { role: 'student' }));
            setAuthReady(true);
          }
        },
        (error) => {
          setAuthReady(true);
          handleFirestoreError(error, OperationType.GET, userPath);
        }
      );
    });

    return () => {
      unsubAuth();
      if (unsubUserDoc) unsubUserDoc();
    };
  }, []);

  // Live Firestore enrollments subscription for the currently signed-in user
  useEffect(() => {
    if (!firebaseUser) {
      setEnrolledCourseIds([]);
      setEnrollmentsLoading(false);
      return;
    }

    setEnrollmentsLoading(true);
    const enrollmentsPath = `enrollments?uid=${firebaseUser.uid}`;
    const q = query(collection(db, 'enrollments'), where('uid', '==', firebaseUser.uid), limit(100));

    const unsub = onSnapshot(
      q,
      (snap) => {
        const ids = snap.docs
          .map((d) => {
            const data = d.data() as { courseId?: unknown };
            return typeof data.courseId === 'string' ? data.courseId : '';
          })
          .filter(Boolean);
        setEnrolledCourseIds(Array.from(new Set(ids)));
        setEnrollmentsLoading(false);
      },
      (error) => {
        setEnrolledCourseIds([]);
        setEnrollmentsLoading(false);
        handleFirestoreError(error, OperationType.LIST, enrollmentsPath);
      }
    );

    return () => unsub();
  }, [firebaseUser]);

  // Live Firestore pending enrollment_requests subscription for the currently signed-in user
  useEffect(() => {
    if (!firebaseUser) {
      setPendingRequestCourseIds([]);
      setEnrollmentRequestsLoading(false);
      return;
    }

    setEnrollmentRequestsLoading(true);
    const reqPath = `enrollment_requests?uid=${firebaseUser.uid}`;
    const q = query(
      collection(db, 'enrollment_requests'),
      where('uid', '==', firebaseUser.uid),
      limit(100)
    );

    const unsub = onSnapshot(
      q,
      (snap) => {
        const pendingIds = snap.docs
          .filter((d) => {
            const data = d.data() as { status?: unknown };
            return data.status === 'pending';
          })
          .map((d) => {
            const data = d.data() as { courseId?: unknown };
            return typeof data.courseId === 'string' ? data.courseId : '';
          })
          .filter(Boolean);
        setPendingRequestCourseIds(Array.from(new Set(pendingIds)));
        setEnrollmentRequestsLoading(false);
      },
      (error) => {
        setPendingRequestCourseIds([]);
        setEnrollmentRequestsLoading(false);
        handleFirestoreError(error, OperationType.LIST, reqPath);
      }
    );

    return () => unsub();
  }, [firebaseUser]);

  const userRole = user?.role ?? null;

  const refreshCourses = async () => {
    setCoursesLoading(true);
    try {
      const baseList =
        userRole === 'admin' || userRole === 'teacher'
          ? await fetchAllCoursesForStaff()
          : await fetchPublishedCourses();

      const missingEnrolledIds = enrolledCourseIds.filter(
        (id) => !baseList.some((course) => course.id === id)
      );
      if (missingEnrolledIds.length > 0 && firebaseUser) {
        const extraEnrolled = await fetchEnrolledCoursesByIds(missingEnrolledIds);
        setCourses([...baseList, ...extraEnrolled]);
      } else {
        setCourses(baseList);
      }
    } catch {
      // Errors surfaced via handleFirestoreError in courseService
    } finally {
      setCoursesLoading(false);
    }
  };

  useEffect(() => {
    if (!authReady) return;
    void refreshCourses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, userRole, enrolledCourseIds.join(',')]);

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

  const changeLanguage = (next: LanguageCode) => {
    if (next === language) return;
    setLanguage(next);
    pushToast(next === 'bn' ? 'ভাষা বাংলায় পরিবর্তন করা হয়েছে' : 'Language switched to English', 'info');
  };

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const next = prev === 'en' ? 'bn' : 'en';
      pushToast(next === 'bn' ? 'ভাষা বাংলায় পরিবর্তন করা হয়েছে' : 'Language switched to English', 'info');
      return next;
    });
  };

  const ensureFirestoreUserDoc = async (
    fbUser: FirebaseUser,
    overrideFields?: { name?: string; phone?: string; email?: string }
  ): Promise<UserRole> => {
    const userPath = `users/${fbUser.uid}`;
    const userRef = doc(db, 'users', fbUser.uid);
    creatingUserDocUidRef.current = fbUser.uid;

    try {
      let existingSnap;
      try {
        existingSnap = await getDoc(userRef);
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, userPath);
      }

      if (existingSnap.exists()) {
        const data = existingSnap.data() as Partial<FirestoreUserRecord>;
        const profile = buildUserProfile(fbUser, data);
        setUser(profile);
        setAuthReady(true);
        return profile.role;
      }

      const cleanName = (
        overrideFields?.name ||
        fbUser.displayName ||
        fbUser.email?.split('@')[0] ||
        'Student'
      )
        .trim()
        .slice(0, 120);
      const cleanEmail = (overrideFields?.email || fbUser.email || '').trim().toLowerCase().slice(0, 160);
      const cleanPhone = (overrideFields?.phone || fbUser.phoneNumber || '').trim().slice(0, 30);

      const newDocPayload = {
        uid: fbUser.uid,
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        role: 'student' as const,
        createdAt: serverTimestamp(),
      };

      try {
        await setDoc(userRef, newDocPayload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, userPath);
      }

      setUser(buildUserProfile(fbUser, newDocPayload));
      setAuthReady(true);
      return 'student';
    } finally {
      creatingUserDocUidRef.current = null;
    }
  };

  const signUpWithEmail = async (payload: SignUpPayload): Promise<UserRole> => {
    const cleanName = payload.name.trim().slice(0, 120);
    const cleanEmail = payload.email.trim().toLowerCase();
    const cleanPhone = payload.phone.trim().slice(0, 30);

    const cred = await createUserWithEmailAndPassword(auth, cleanEmail, payload.password);
    creatingUserDocUidRef.current = cred.user.uid;

    try {
      await updateProfile(cred.user, { displayName: cleanName });
    } catch {
      // Non-fatal if displayName update fails; Firestore doc holds canonical name
    }

    const userPath = `users/${cred.user.uid}`;
    const userRef = doc(db, 'users', cred.user.uid);
    const newDocPayload = {
      uid: cred.user.uid,
      name: cleanName,
      email: (cred.user.email ?? cleanEmail).toLowerCase(),
      phone: cleanPhone,
      role: 'student' as const,
      createdAt: serverTimestamp(),
    };

    try {
      await setDoc(userRef, newDocPayload);
    } catch (err) {
      creatingUserDocUidRef.current = null;
      handleFirestoreError(err, OperationType.CREATE, userPath);
    }

    creatingUserDocUidRef.current = null;
    setUser(buildUserProfile(cred.user, newDocPayload));
    setAuthReady(true);
    return 'student';
  };

  const loginWithEmail = async (email: string, password: string): Promise<UserRole> => {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    return ensureFirestoreUserDoc(cred.user);
  };

  const loginWithGoogle = async (): Promise<UserRole> => {
    const cred = await signInWithPopup(auth, googleProvider);
    return ensureFirestoreUserDoc(cred.user);
  };

  const sendPasswordReset = async (email: string): Promise<void> => {
    await sendPasswordResetEmail(auth, email.trim());
  };

  const logout = async (): Promise<void> => {
    await signOut(auth);
    setUser(null);
    setFirebaseUser(null);
    setEnrolledCourseIds([]);
    setPendingRequestCourseIds([]);
    setCompletedLessonIds([]);
    setBookmarkedLessonIds([]);
    setStudyTasks([]);
    setExamResults([]);
    pushToast(
      language === 'bn' ? 'সফলভাবে লগআউট সম্পন্ন হয়েছে' : 'Signed out successfully',
      'info'
    );
  };

  const requestCourseEnrollment = async (course: FirestoreCourse): Promise<void> => {
    if (!firebaseUser || !user) {
      throw new Error('Authentication required to request enrollment.');
    }
    await createEnrollmentRequest({
      uid: firebaseUser.uid,
      courseId: course.id,
      studentName: user.name,
      studentEmail: user.email,
      studentPhone: user.phone,
      courseTitle: course.title,
    });
    setPendingRequestCourseIds((prev) => (prev.includes(course.id) ? prev : [...prev, course.id]));
    pushToast(
      language === 'bn'
        ? 'ভর্তির অনুরোধ পাঠানো হয়েছে। অ্যাডমিন অনুমোদনের পর কোর্স আনলক হবে।'
        : 'Enrollment request submitted (Pending admin approval).',
      'success'
    );
  };

  const updateStudentProfile = async (updates: ProfileUpdates, toastMessage?: string): Promise<void> => {
    if (!firebaseUser) return;
    const userPath = `users/${firebaseUser.uid}`;
    const userRef = doc(db, 'users', firebaseUser.uid);

    const safePayload: Record<string, unknown> = {};
    if (typeof updates.name === 'string' && updates.name.trim()) {
      safePayload.name = updates.name.trim().slice(0, 120);
    }
    const nextPhone = updates.phone ?? updates.mobile;
    if (typeof nextPhone === 'string') {
      safePayload.phone = nextPhone.trim().slice(0, 30);
    }
    if (typeof updates.institution === 'string') {
      safePayload.institution = updates.institution.trim().slice(0, 160);
    }
    if (updates.targetTrack) {
      safePayload.targetTrack = updates.targetTrack;
    }
    if (typeof updates.targetYear === 'string') {
      safePayload.targetYear = updates.targetYear.trim().slice(0, 10);
    }
    if (typeof updates.hidePublicRank === 'boolean') {
      safePayload.hidePublicRank = updates.hidePublicRank;
    }

    if (Object.keys(safePayload).length === 0) return;

    try {
      await updateDoc(userRef, safePayload);
      if (toastMessage) {
        pushToast(toastMessage, 'success');
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, userPath);
    }
  };

  const updateUserRoleByAdmin = async (targetUid: string, nextRole: UserRole): Promise<void> => {
    if (!firebaseUser || user?.role !== 'admin') {
      throw new Error('Only administrators can update user roles.');
    }
    const userPath = `users/${targetUid}`;
    try {
      await updateDoc(doc(db, 'users', targetUid), { role: nextRole });
      pushToast(
        language === 'bn' ? 'ব্যবহারকারীর রোল আপডেট হয়েছে' : `User role updated to ${nextRole}`,
        'success'
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, userPath);
    }
  };

  const updateNotificationPrefs = (prefs: Partial<NotificationPrefs>) => {
    setNotificationPrefs((prev) => ({ ...prev, ...prefs }));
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
    pushToast(`Exam submitted · Score ${result.score}/${result.totalMarks}`, 'success');
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        language,
        toggleLanguage,
        changeLanguage,
        copy: UI_COPY[language],
        authReady,
        firebaseUser,
        role: user?.role ?? null,
        user,
        signUpWithEmail,
        loginWithEmail,
        loginWithGoogle,
        sendPasswordReset,
        logout,
        updateStudentProfile,
        updateUserRoleByAdmin,
        notificationPrefs,
        updateNotificationPrefs,
        courses,
        coursesLoading,
        refreshCourses,
        enrolledCourseIds,
        enrollmentsLoading,
        pendingRequestCourseIds,
        enrollmentRequestsLoading,
        requestCourseEnrollment,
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
