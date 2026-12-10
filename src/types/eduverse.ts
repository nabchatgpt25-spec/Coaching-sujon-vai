export type UserRole = 'student' | 'teacher' | 'admin';

export type AcademicTrack = 'medical' | 'engineering' | 'university' | 'hsc';

export type CourseLevel = 'Foundation' | 'Admission Intensive' | 'Model Test Pack' | 'Crash Revision';

export type LanguageCode = 'en' | 'bn';

export interface FirestoreCourse {
  id: string;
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
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface FirestoreLesson {
  id: string;
  courseId: string;
  title: string;
  videoUrl: string;
  order: number;
  titleBn?: string;
  durationMinutes?: number;
  description?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface FirestoreEnrollment {
  id: string;
  uid: string;
  courseId: string;
  enrolledAt?: unknown;
  enrolledBy?: string;
}

export type EnrollmentRequestStatus = 'pending' | 'approved' | 'rejected';

export interface FirestoreEnrollmentRequest {
  id: string;
  uid: string;
  courseId: string;
  status: EnrollmentRequestStatus;
  requestedAt?: unknown;
  studentName?: string;
  studentEmail?: string;
  studentPhone?: string;
  courseTitle?: string;
  reviewedAt?: unknown;
  reviewedBy?: string;
}

export interface UserProfile {
  id: string;
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  phone: string;
  mobile: string;
  createdAt?: unknown;
  targetTrack: AcademicTrack;
  targetYear: string;
  institution: string;
  avatarUrl?: string;
  profileCompletion: number;
  studyStreakDays: number;
  dailyGoalMinutes: number;
  todayStudiedMinutes: number;
  learningPoints: number;
  hidePublicRank: boolean;
}

export interface Instructor {
  id: string;
  name: string;
  nameBn?: string;
  roleTitle: string;
  roleTitleBn?: string;
  institution: string;
  institutionBn?: string;
  subjectEn: string;
  subjectBn: string;
  tracks: AcademicTrack[];
  tracksPlaceholderEn?: string;
  tracksPlaceholderBn?: string;
  experienceYears: number | string;
  experienceEn?: string;
  experienceBn?: string;
  studentsMentored: number;
  avatarUrl?: string;
  initials: string;
  bio: string;
  bioBn?: string;
  teachingFocus: string[];
  teachingFocusBn?: string[];
  isDemoSample?: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  titleBn: string;
  durationMinutes: number;
  type: 'video' | 'live' | 'mcq' | 'notes';
  isFreePreview: boolean;
  hasPdfNotes: boolean;
  mcqCount: number;
  completed?: boolean;
  lastPositionSec?: number;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface CourseChapter {
  id: string;
  title: string;
  titleBn: string;
  modules: CourseModule[];
}

export interface CourseSubject {
  id: string;
  nameEn: string;
  nameBn: string;
  chapters: CourseChapter[];
}

export interface CourseReview {
  id: string;
  studentName: string;
  batchLabel: string;
  rating: number;
  comment: string;
  date: string;
  isDemoSample?: boolean;
}

export type CourseDeliveryType = 'Recorded & Live' | 'Recorded' | 'Model Test Pack';

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  track: AcademicTrack;
  level: CourseLevel;
  deliveryType: CourseDeliveryType;
  subjectTags: string[];
  batchCode: string;
  durationMonths: number;
  totalLessons: number;
  totalExams: number;
  enrolledCount: number;
  priceBdt: number;
  originalPriceBdt: number;
  isFree: boolean;
  featured: boolean;
  createdAt: string;
  rating: number;
  reviewCount: number;
  thumbnailUrl?: string;
  instructorId: string;
  requiredLevel: string;
  whatYouWillLearn: string[];
  whoShouldEnroll: string[];
  highlights: string[];
  subjects: CourseSubject[];
  reviews: CourseReview[];
}

export type ResourceCategory =
  | 'Biology'
  | 'Chemistry'
  | 'Physics'
  | 'Mathematics'
  | 'English'
  | 'General Knowledge'
  | 'Admission Guides';

export type ResourceType = 'PDF' | 'Video' | 'MCQ Practice' | 'Article' | 'Study Guide';

export interface FreeResourceItem {
  id: string;
  title: string;
  titleBn: string;
  category: ResourceCategory;
  type: ResourceType;
  track: AcademicTrack;
  durationOrPages: string;
  summary: string;
  previewHighlights: string[];
  linkedCourseId?: string;
  isDemoSample: boolean;
}

export interface DemoResultShowcaseItem {
  id: string;
  year: string;
  track: AcademicTrack;
  sampleLearnerLabel: string;
  programTitle: string;
  achievementSummary: string;
  verificationStatus: 'Sample Demo Showcase';
  note: string;
}

export interface DemoTestimonialItem {
  id: string;
  studentLabel: string;
  track: AcademicTrack;
  cohortLabel: string;
  quote: string;
  rating: number;
  isDemoSample: true;
}

export interface ExamItem {
  id: string;
  title: string;
  courseId: string;
  track: AcademicTrack;
  category: 'Chapter Test' | 'Subject Test' | 'Full Model Test' | 'Grand Test' | 'Daily Practice';
  questionCount: number;
  durationMinutes: number;
  negativeMarkPerWrong: number;
  scheduledAt: string;
  status: 'live' | 'upcoming' | 'completed';
  bestScore?: number;
  totalMarks: number;
}

export interface DemoQuestion {
  id: string;
  subjectEn: string;
  subjectBn: string;
  chapter: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamResultSummary {
  id: string;
  examId: string;
  examTitle: string;
  date: string;
  score: number;
  totalMarks: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  accuracyPercent: number;
  timeSpentMinutes: number;
  rank: number;
  totalParticipants: number;
  percentile: number;
  subjectBreakdown: {
    subjectEn: string;
    subjectBn: string;
    accuracy: number;
    score: number;
    maxScore: number;
  }[];
}

export interface StudyTask {
  id: string;
  title: string;
  subjectEn: string;
  subjectBn: string;
  dueLabel: string;
  durationMinutes: number;
  priority: 'high' | 'medium' | 'routine';
  completed: boolean;
  type: 'lesson' | 'revision' | 'exam' | 'mistake-review';
}

export interface MistakeRecord {
  id: string;
  subjectEn: string;
  subjectBn: string;
  topic: string;
  questionSnippet: string;
  wrongAttempts: number;
  nextRevisionLabel: string;
  mastered: boolean;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorRole: 'Student' | 'Teacher' | 'Mentor';
  batchLabel: string;
  subjectEn: string;
  subjectBn: string;
  title: string;
  body: string;
  repliesCount: number;
  helpfulCount: number;
  createdAt: string;
  resolved: boolean;
}

export interface StudyRoom {
  id: string;
  name: string;
  track: AcademicTrack;
  activeStudents: number;
  focusMinutesRemaining: number;
  goalSummary: string;
}

export interface AdminStudentRow {
  id: string;
  name: string;
  email: string;
  track: AcademicTrack;
  batchCode: string;
  enrolledCourses: number;
  completionPercent: number;
  status: 'Active' | 'Suspended' | 'Pending';
  joinedDate: string;
}

export interface AdminOrderRow {
  id: string;
  studentName: string;
  courseTitle: string;
  gateway: 'SSLCommerz' | 'bKash' | 'Nagad';
  amountBdt: number;
  status: 'Verified' | 'Pending' | 'Refund Requested';
  date: string;
}
