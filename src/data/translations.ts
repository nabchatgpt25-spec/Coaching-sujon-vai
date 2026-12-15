import { AcademicTrack, LanguageCode } from '../types/eduverse';

export const TRACK_LABELS: Record<AcademicTrack, { en: string; bn: string; shortEn: string; shortBn: string }> = {
  medical: {
    en: 'Medical Admission',
    bn: 'মেডিকেল ভর্তি প্রস্তুতি',
    shortEn: 'Medical',
    shortBn: 'মেডিকেল',
  },
  engineering: {
    en: 'Engineering Admission',
    bn: 'ইঞ্জিনিয়ারিং ভর্তি প্রস্তুতি',
    shortEn: 'Engineering',
    shortBn: 'ইঞ্জিনিয়ারিং',
  },
  university: {
    en: 'University Ka/Kha/GST',
    bn: 'বিশ্ববিদ্যালয় ক/খ/গুচ্ছ',
    shortEn: 'University',
    shortBn: 'বিশ্ববিদ্যালয়',
  },
  hsc: {
    en: 'HSC Academic Mastery',
    bn: 'এইচএসসি একাডেমিক প্রোগ্রাম',
    shortEn: 'HSC Academic',
    shortBn: 'এইচএসসি',
  },
};

export const UI_COPY: Record<
  LanguageCode,
  {
    navHome: string;
    navPrograms: string;
    navCourses: string;
    navMedical: string;
    navEngineering: string;
    navUniversity: string;
    navTeachers: string;
    navResults: string;
    navResources: string;
    navAbout: string;
    navCommunity: string;
    navLogin: string;
    navEnroll: string;
    ctaPortal: string;
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    featuredCoursesHeading: string;
    tracksHeading: string;
    whyHeading: string;
    teachersHeading: string;
    resultsHeading: string;
    dashboardOverview: string;
    myCourses: string;
    exams: string;
    results: string;
    planner: string;
    aiTutor: string;
    community: string;
    teacherHub: string;
    adminCenter: string;
    demoBanner: string;
  }
> = {
  en: {
    navHome: 'Home',
    navPrograms: 'Programs',
    navCourses: 'Courses',
    navMedical: 'Medical Admission',
    navEngineering: 'Engineering Admission',
    navUniversity: 'University Admission',
    navTeachers: 'Teachers',
    navResults: 'Results',
    navResources: 'Resources',
    navAbout: 'About Us',
    navCommunity: 'Community',
    navLogin: 'Login',
    navEnroll: 'Get Started',
    ctaPortal: 'Student Portal',
    heroTitle: 'Your Dream University Starts With the Right Preparation.',
    heroSubtitle:
      'Structured HSC, Medical, Engineering, and University admission preparation powered by expert-led courses, smart timed exams, and personalized AI learning support.',
    heroPrimaryCta: 'Explore Courses',
    heroSecondaryCta: 'Take a Free Model Test',
    featuredCoursesHeading: 'Featured Courses',
    tracksHeading: 'Academic Tracks',
    whyHeading: 'Why Aspire Scholar',
    teachersHeading: 'Faculty Showcase',
    resultsHeading: 'Results & Achievements Showcase',
    dashboardOverview: 'Overview',
    myCourses: 'My Courses',
    exams: 'Examinations',
    results: 'Results & Analytics',
    planner: 'Study Planner',
    aiTutor: 'AI Tutor',
    community: 'Community',
    teacherHub: 'Teacher Workspace',
    adminCenter: 'Admin Center',
    demoBanner: 'Aspire Scholar Student & Faculty Portal',
  },
  bn: {
    navHome: 'হোম',
    navPrograms: 'প্রোগ্রামসমূহ',
    navCourses: 'কোর্সসমূহ',
    navMedical: 'মেডিকেল',
    navEngineering: 'ইঞ্জিনিয়ারিং',
    navUniversity: 'বিশ্ববিদ্যালয়',
    navTeachers: 'শিক্ষকমণ্ডলী',
    navResults: 'ফলাফল',
    navResources: 'রিসোর্স',
    navAbout: 'আমাদের সম্পর্কে',
    navCommunity: 'কমিউনিটি',
    navLogin: 'লগইন',
    navEnroll: 'শুরু করুন',
    ctaPortal: 'স্টুডেন্ট পোর্টাল',
    heroTitle: 'সঠিক প্রস্তুতিতেই শুরু হোক আপনার স্বপ্নের ক্যাম্পাসের যাত্রা।',
    heroSubtitle:
      'মেডিকেল, ইঞ্জিনিয়ারিং, বিশ্ববিদ্যালয় এবং এইচএসসি প্রস্তুতির জন্য অধ্যায়ভিত্তিক কোর্স, স্মার্ট মডেল টেস্ট এবং এআই-সহায়তায় সুসংগঠিত ডিজিটাল ক্যাম্পাস।',
    heroPrimaryCta: 'কোর্স দেখুন',
    heroSecondaryCta: 'ফ্রি মডেল টেস্ট দিন',
    featuredCoursesHeading: 'জনপ্রিয় কোর্সসমূহ',
    tracksHeading: 'একাডেমিক ট্র্যাকসমূহ',
    whyHeading: 'কেন Aspire Scholar',
    teachersHeading: 'অভিজ্ঞ শিক্ষকমণ্ডলী',
    resultsHeading: 'সাফল্যের প্রদর্শনী',
    dashboardOverview: 'ড্যাশবোর্ড',
    myCourses: 'আমার কোর্স',
    exams: 'পরীক্ষা কেন্দ্র',
    results: 'ফলাফল ও বিশ্লেষণ',
    planner: 'স্টাডি প্ল্যানার',
    aiTutor: 'এআই টিউটর',
    community: 'শিক্ষার্থী কমিউনিটি',
    teacherHub: 'টিচার ওয়ার্কস্পেস',
    adminCenter: 'অ্যাডমিন কন্ট্রোল',
    demoBanner: 'Aspire Scholar শিক্ষার্থী ও শিক্ষক পোর্টাল',
  },
};

