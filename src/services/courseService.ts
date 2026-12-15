import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { FirestoreUserRecord } from '../context/AppContext';
import { OperationType, db, handleFirestoreError } from '../firebase';
import {
  FirestoreCourse,
  FirestoreEnrollment,
  FirestoreEnrollmentRequest,
  FirestoreLesson,
} from '../types/eduverse';

function toCleanId(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function mapCourseDoc(id: string, data: Record<string, unknown>): FirestoreCourse {
  return {
    id,
    title: typeof data.title === 'string' ? data.title : 'Untitled Course',
    category: typeof data.category === 'string' ? data.category : 'hsc',
    price: typeof data.price === 'number' && !Number.isNaN(data.price) ? data.price : 0,
    description: typeof data.description === 'string' ? data.description : '',
    isPublished: Boolean(data.isPublished),
    isDemoSample: Boolean(data.isDemoSample),
    titleBn: typeof data.titleBn === 'string' ? data.titleBn : undefined,
    descriptionBn: typeof data.descriptionBn === 'string' ? data.descriptionBn : undefined,
    batchCode: typeof data.batchCode === 'string' ? data.batchCode : undefined,
    instructorName: typeof data.instructorName === 'string' ? data.instructorName : undefined,
    thumbnailUrl: typeof data.thumbnailUrl === 'string' ? data.thumbnailUrl : undefined,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}

function mapLessonDoc(id: string, data: Record<string, unknown>): FirestoreLesson {
  return {
    id,
    courseId: typeof data.courseId === 'string' ? data.courseId : '',
    title: typeof data.title === 'string' ? data.title : 'Untitled Lesson',
    videoUrl: typeof data.videoUrl === 'string' ? data.videoUrl : '',
    order: typeof data.order === 'number' && !Number.isNaN(data.order) ? data.order : 0,
    titleBn: typeof data.titleBn === 'string' ? data.titleBn : undefined,
    durationMinutes:
      typeof data.durationMinutes === 'number' && !Number.isNaN(data.durationMinutes)
        ? data.durationMinutes
        : undefined,
    description: typeof data.description === 'string' ? data.description : undefined,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}

export async function fetchPublishedCourses(): Promise<FirestoreCourse[]> {
  try {
    const q = query(collection(db, 'courses'), where('isPublished', '==', true), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapCourseDoc(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => a.title.localeCompare(b.title));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'courses');
  }
}

export async function fetchAllCoursesForStaff(): Promise<FirestoreCourse[]> {
  try {
    const q = query(collection(db, 'courses'), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapCourseDoc(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => a.title.localeCompare(b.title));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'courses');
  }
}

export async function fetchCourseById(courseId: string): Promise<FirestoreCourse | null> {
  if (!courseId || !/^[a-zA-Z0-9_-]{1,128}$/.test(courseId)) return null;
  try {
    const snap = await getDoc(doc(db, 'courses', courseId));
    if (!snap.exists()) return null;
    return mapCourseDoc(snap.id, snap.data() as Record<string, unknown>);
  } catch (err: unknown) {
    // Unpublished draft courses return permission-denied to non-enrolled/non-staff visitors
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code: unknown }).code)
        : '';
    if (code === 'permission-denied') {
      return null;
    }
    handleFirestoreError(err, OperationType.GET, `courses/${courseId}`);
  }
}

export async function fetchEnrolledCoursesByIds(courseIds: string[]): Promise<FirestoreCourse[]> {
  const validIds = Array.from(new Set(courseIds)).filter((id) => /^[a-zA-Z0-9_-]{1,128}$/.test(id));
  if (validIds.length === 0) return [];
  const results = await Promise.all(validIds.map((id) => fetchCourseById(id)));
  return results.filter((c): c is FirestoreCourse => c !== null);
}

export async function saveCourseToFirestore(
  input: {
    id?: string;
    title: string;
    category: string;
    price: number;
    description: string;
    isPublished: boolean;
    isDemoSample?: boolean;
    titleBn?: string;
    descriptionBn?: string;
    batchCode?: string;
    instructorName?: string;
    thumbnailUrl?: string;
  },
  isNew: boolean
): Promise<string> {
  const courseId =
    input.id && /^[a-zA-Z0-9_-]{1,128}$/.test(input.id)
      ? input.id
      : toCleanId(input.title) || `course_${Date.now()}`;
  const path = `courses/${courseId}`;

  const payload: Record<string, unknown> = {
    title: input.title.trim().slice(0, 200),
    category: input.category.trim().slice(0, 60) || 'hsc',
    price: Math.max(0, Math.min(1000000, Number(input.price) || 0)),
    description: input.description.trim().slice(0, 5000),
    isPublished: Boolean(input.isPublished),
    updatedAt: serverTimestamp(),
  };

  if (typeof input.isDemoSample === 'boolean') payload.isDemoSample = input.isDemoSample;
  if (input.titleBn?.trim()) payload.titleBn = input.titleBn.trim().slice(0, 200);
  if (input.descriptionBn?.trim()) payload.descriptionBn = input.descriptionBn.trim().slice(0, 5000);
  if (input.batchCode?.trim()) payload.batchCode = input.batchCode.trim().slice(0, 40);
  if (input.instructorName?.trim()) payload.instructorName = input.instructorName.trim().slice(0, 120);
  if (input.thumbnailUrl?.trim()) payload.thumbnailUrl = input.thumbnailUrl.trim().slice(0, 500);

  try {
    if (isNew) {
      payload.createdAt = serverTimestamp();
      await setDoc(doc(db, 'courses', courseId), payload);
    } else {
      await updateDoc(doc(db, 'courses', courseId), payload);
    }
    return courseId;
  } catch (err) {
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteCourseFromFirestore(courseId: string): Promise<void> {
  const path = `courses/${courseId}`;
  try {
    await deleteDoc(doc(db, 'courses', courseId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function fetchLessonsForCourse(courseId: string): Promise<FirestoreLesson[]> {
  if (!courseId || !/^[a-zA-Z0-9_-]{1,128}$/.test(courseId)) return [];
  try {
    const q = query(collection(db, 'lessons'), where('courseId', '==', courseId), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapLessonDoc(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => a.order - b.order);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `lessons?courseId=${courseId}`);
  }
}

export async function saveLessonToFirestore(
  input: {
    id?: string;
    courseId: string;
    title: string;
    videoUrl: string;
    order: number;
    titleBn?: string;
    durationMinutes?: number;
    description?: string;
  },
  isNew: boolean
): Promise<string> {
  const lessonId =
    input.id && /^[a-zA-Z0-9_-]{1,128}$/.test(input.id)
      ? input.id
      : `${input.courseId}_les_${Date.now()}`;
  const path = `lessons/${lessonId}`;

  const payload: Record<string, unknown> = {
    courseId: input.courseId,
    title: input.title.trim().slice(0, 200),
    videoUrl: input.videoUrl.trim().slice(0, 1000),
    order: Math.max(0, Math.min(10000, Math.round(Number(input.order) || 0))),
    updatedAt: serverTimestamp(),
  };

  if (input.titleBn?.trim()) payload.titleBn = input.titleBn.trim().slice(0, 200);
  if (typeof input.durationMinutes === 'number' && input.durationMinutes >= 0) {
    payload.durationMinutes = Math.min(1000, Math.round(input.durationMinutes));
  }
  if (input.description?.trim()) payload.description = input.description.trim().slice(0, 2000);

  try {
    if (isNew) {
      payload.createdAt = serverTimestamp();
      await setDoc(doc(db, 'lessons', lessonId), payload);
    } else {
      await updateDoc(doc(db, 'lessons', lessonId), payload);
    }
    return lessonId;
  } catch (err) {
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteLessonFromFirestore(lessonId: string): Promise<void> {
  const path = `lessons/${lessonId}`;
  try {
    await deleteDoc(doc(db, 'lessons', lessonId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function fetchAllUsersForStaff(): Promise<FirestoreUserRecord[]> {
  try {
    const q = query(collection(db, 'users'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Partial<FirestoreUserRecord>;
      return {
        uid: data.uid ?? d.id,
        name: data.name ?? 'Unnamed',
        email: data.email ?? '',
        phone: data.phone ?? '',
        role: data.role === 'admin' || data.role === 'teacher' ? data.role : 'student',
        createdAt: data.createdAt,
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'users');
  }
}

export async function fetchEnrollmentsForUser(studentUid: string): Promise<FirestoreEnrollment[]> {
  if (!studentUid) return [];
  try {
    const q = query(collection(db, 'enrollments'), where('uid', '==', studentUid), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        id: d.id,
        uid: typeof data.uid === 'string' ? data.uid : studentUid,
        courseId: typeof data.courseId === 'string' ? data.courseId : '',
        enrolledAt: data.enrolledAt,
        enrolledBy: typeof data.enrolledBy === 'string' ? data.enrolledBy : undefined,
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `enrollments?uid=${studentUid}`);
  }
}

export async function enrollStudentInCourse(
  studentUid: string,
  courseId: string,
  actorUid: string
): Promise<void> {
  const enrollmentId = `${studentUid}_${courseId}`;
  const path = `enrollments/${enrollmentId}`;
  try {
    await setDoc(doc(db, 'enrollments', enrollmentId), {
      uid: studentUid,
      courseId,
      enrolledAt: serverTimestamp(),
      enrolledBy: actorUid,
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function unenrollStudentFromCourse(studentUid: string, courseId: string): Promise<void> {
  const enrollmentId = `${studentUid}_${courseId}`;
  const path = `enrollments/${enrollmentId}`;
  try {
    await deleteDoc(doc(db, 'enrollments', enrollmentId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function createEnrollmentRequest(input: {
  uid: string;
  courseId: string;
  studentName?: string;
  studentEmail?: string;
  studentPhone?: string;
  courseTitle?: string;
}): Promise<void> {
  const requestId = `${input.uid}_${input.courseId}`;
  const path = `enrollment_requests/${requestId}`;
  const payload: Record<string, unknown> = {
    uid: input.uid,
    courseId: input.courseId,
    status: 'pending',
    requestedAt: serverTimestamp(),
  };

  if (input.studentName?.trim()) payload.studentName = input.studentName.trim().slice(0, 120);
  if (input.studentEmail?.trim()) payload.studentEmail = input.studentEmail.trim().slice(0, 160);
  if (input.studentPhone?.trim()) payload.studentPhone = input.studentPhone.trim().slice(0, 30);
  if (input.courseTitle?.trim()) payload.courseTitle = input.courseTitle.trim().slice(0, 200);

  try {
    await setDoc(doc(db, 'enrollment_requests', requestId), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function fetchPendingEnrollmentRequests(): Promise<FirestoreEnrollmentRequest[]> {
  try {
    const q = query(
      collection(db, 'enrollment_requests'),
      where('status', '==', 'pending'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        id: d.id,
        uid: typeof data.uid === 'string' ? data.uid : '',
        courseId: typeof data.courseId === 'string' ? data.courseId : '',
        status:
          data.status === 'approved' || data.status === 'rejected' ? data.status : 'pending',
        requestedAt: data.requestedAt,
        studentName: typeof data.studentName === 'string' ? data.studentName : undefined,
        studentEmail: typeof data.studentEmail === 'string' ? data.studentEmail : undefined,
        studentPhone: typeof data.studentPhone === 'string' ? data.studentPhone : undefined,
        courseTitle: typeof data.courseTitle === 'string' ? data.courseTitle : undefined,
        reviewedAt: data.reviewedAt,
        reviewedBy: typeof data.reviewedBy === 'string' ? data.reviewedBy : undefined,
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'enrollment_requests?status=pending');
  }
}

export async function approveEnrollmentRequest(
  req: { id: string; uid: string; courseId: string },
  actorUid: string
): Promise<void> {
  const enrollmentId = `${req.uid}_${req.courseId}`;
  const path = `enrollments/${enrollmentId}`;
  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'enrollments', enrollmentId), {
      uid: req.uid,
      courseId: req.courseId,
      enrolledAt: serverTimestamp(),
      enrolledBy: actorUid,
    });
    batch.update(doc(db, 'enrollment_requests', req.id), {
      status: 'approved',
      reviewedAt: serverTimestamp(),
      reviewedBy: actorUid,
    });
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function rejectEnrollmentRequest(requestId: string, actorUid: string): Promise<void> {
  const path = `enrollment_requests/${requestId}`;
  try {
    await updateDoc(doc(db, 'enrollment_requests', requestId), {
      status: 'rejected',
      reviewedAt: serverTimestamp(),
      reviewedBy: actorUid,
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function importStarterCatalogToFirestore(): Promise<void> {
  const starterCourses = [
    {
      id: 'med-dmc-26',
      title: 'Medical & Dental Admission Program 2026 [Demo]',
      titleBn: 'মেডিকেল ও ডেন্টাল এডমিশন প্রোগ্রাম ২০২৬ [ডেমো]',
      category: 'medical',
      price: 3800,
      description:
        '[Demo Catalog Item in Firestore] NCTB textbook-aligned Biology, Chemistry & Physics classes with timed 100-MCQ model tests and bilingual notes.',
      descriptionBn:
        '[Firestore ডেমো ক্যাটালগ] এনসিটিবি মূল বইভিত্তিক জীববিজ্ঞান, রসায়ন ও পদার্থ ক্লাস, ১০০ নম্বরের টাইমড মডেল টেস্ট ও অধ্যায়ভিত্তিক নোট।',
      batchCode: 'DEMO-MED-26',
      instructorName: 'Aspire Scholar Sample Faculty',
      isPublished: true,
      isDemoSample: true,
    },
    {
      id: 'eng-buet-26',
      title: 'Engineering Master Admission Program 2026 [Demo]',
      titleBn: 'ইঞ্জিনিয়ারিং এডমিশন মাস্টার প্রোগ্রাম ২০২৬ [ডেমো]',
      category: 'engineering',
      price: 4500,
      description:
        '[Demo Catalog Item in Firestore] Deep Physics, Higher Math & Chemistry written and MCQ preparation structured for BUET, KUET, RUET, and CUET.',
      descriptionBn:
        '[Firestore ডেমো ক্যাটালগ] বুয়েট, কুয়েট, রুয়েট ও চুয়েটের জন্য পদার্থ, উচ্চতর গণিত ও রসায়নের গভীর লিখিত ও এমসিকিউ প্রস্তুতি।',
      batchCode: 'DEMO-ENG-26',
      instructorName: 'Aspire Scholar Sample Faculty',
      isPublished: true,
      isDemoSample: true,
    },
    {
      id: 'uni-du-ka-26',
      title: 'Dhaka University Ka & GST Admission 2026 [Demo]',
      titleBn: 'ঢাকা বিশ্ববিদ্যালয় ‘ক’ ও গুচ্ছ প্রোগ্রাম ২০২৬ [ডেমো]',
      category: 'university',
      price: 3200,
      description:
        '[Demo Catalog Item in Firestore] Calculator-free numerical problem solving, MCQ + short-written drills, and Bangla/English prep for DU Ka & GST.',
      descriptionBn:
        '[Firestore ডেমো ক্যাটালগ] ক্যালকুলেটর ছাড়া দ্রুত গাণিতিক সমাধান, এমসিকিউ ও লিখিত অনুশীলন এবং বাংলা-ইংরেজি মডিউল।',
      batchCode: 'DEMO-UNI-26',
      instructorName: 'Aspire Scholar Sample Faculty',
      isPublished: true,
      isDemoSample: true,
    },
    {
      id: 'hsc-26-foundation',
      title: 'HSC Science Academic Mastery Batch 2026 [Demo]',
      titleBn: 'এইচএসসি বিজ্ঞান একাডেমিক মাস্টারি ব্যাচ ২০২৬ [ডেমো]',
      category: 'hsc',
      price: 2800,
      description:
        '[Demo Catalog Item in Firestore] Complete HSC 1st & 2nd Paper Physics, Chemistry, Biology & Higher Math board CQ + MCQ foundation.',
      descriptionBn:
        '[Firestore ডেমো ক্যাটালগ] এইচএসসি ১ম ও ২য় পত্র পদার্থ, রসায়ন, জীববিজ্ঞান ও উচ্চতর গণিতের সম্পূর্ণ সৃজনশীল ও এমসিকিউ প্রস্তুতি।',
      batchCode: 'DEMO-HSC-26',
      instructorName: 'Aspire Scholar Sample Faculty',
      isPublished: true,
      isDemoSample: true,
    },
  ];

  const starterLessons = [
    {
      id: 'med-dmc-26_les_1',
      courseId: 'med-dmc-26',
      title: 'Lesson 01: Human Blood Circulation & Cardiac Cycle',
      titleBn: 'ক্লাস ০১: মানব রক্ত সংবহন ও কার্ডিয়াক চক্র',
      videoUrl: '',
      order: 1,
      durationMinutes: 48,
      description: 'Core NCERT/NCTB lines on heart chambers, valves, and ECG intervals.',
    },
    {
      id: 'med-dmc-26_les_2',
      courseId: 'med-dmc-26',
      title: 'Lesson 02: Periodic Properties & Chemical Bonding Traps',
      titleBn: 'ক্লাস ০২: পর্যায়বৃত্ত ধর্ম ও রাসায়নিক বন্ধনের গুরুত্বপূর্ণ তথ্য',
      videoUrl: '',
      order: 2,
      durationMinutes: 42,
      description: 'High-yield Medical MCQ exceptions in ionization energy and hybridization.',
    },
    {
      id: 'eng-buet-26_les_1',
      courseId: 'eng-buet-26',
      title: 'Lesson 01: Rotational Dynamics & Moment of Inertia',
      titleBn: 'ক্লাস ০১: ঘূর্ণন গতিবিদ্যা ও জড়তার ভ্রামক',
      videoUrl: '',
      order: 1,
      durationMinutes: 54,
      description: 'Parallel & perpendicular axis theorems with BUET written problem sets.',
    },
    {
      id: 'eng-buet-26_les_2',
      courseId: 'eng-buet-26',
      title: 'Lesson 02: Definite Integration & Symmetry Properties',
      titleBn: 'ক্লাস ০২: নির্দিষ্ট যোগজীকরণ ও প্রতিসাম্য ধর্ম',
      videoUrl: '',
      order: 2,
      durationMinutes: 50,
      description: 'King property reductions, area bounds, and engineering problem solving.',
    },
    {
      id: 'uni-du-ka-26_les_1',
      courseId: 'uni-du-ka-26',
      title: 'Lesson 01: Calculator-Free Kinematics & Logarithms',
      titleBn: 'ক্লাস ০১: ক্যালকুলেটর ছাড়া গতিবিদ্যা ও লগারিদম',
      videoUrl: '',
      order: 1,
      durationMinutes: 40,
      description: 'Fast mental estimation strategies for DU Ka & GST exams.',
    },
    {
      id: 'hsc-26-foundation_les_1',
      courseId: 'hsc-26-foundation',
      title: 'Lesson 01: Vector Resolution & Board CQ Structure',
      titleBn: 'ক্লাস ০১: ভেক্টর বিভাজন ও বোর্ড সৃজনশীল লেখার কৌশল',
      videoUrl: '',
      order: 1,
      durationMinutes: 45,
      description: 'Step-by-step CQ presentation for full board marks.',
    },
  ];

  try {
    const batch = writeBatch(db);
    for (const c of starterCourses) {
      batch.set(doc(db, 'courses', c.id), {
        ...c,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    for (const l of starterLessons) {
      batch.set(doc(db, 'lessons', l.id), {
        ...l,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'courses+lessons');
  }
}

export const importStarterCoursesAndLessons = importStarterCatalogToFirestore;

