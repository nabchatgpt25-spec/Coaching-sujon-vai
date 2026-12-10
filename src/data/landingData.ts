import { LanguageCode } from '../types/eduverse';

export interface BilingualText {
  bn: string;
  en: string;
}

export function pickText(text: BilingualText, lang: LanguageCode): string {
  return text[lang];
}

// ============================================================================
// EDUVERSE LANDING PAGE DATA & PLACEHOLDERS
// Edit every stat, fee, teacher, story, FAQ, and contact detail in this file.
// ============================================================================

export const LANDING_NAV_COPY = {
  brand: 'EDUVERSE',
  home: { bn: 'হোম', en: 'Home' },
  courses: { bn: 'কোর্সসমূহ', en: 'Courses' },
  results: { bn: 'ফলাফল', en: 'Results' },
  teachers: { bn: 'শিক্ষকমণ্ডলী', en: 'Teachers' },
  resources: { bn: 'রিসোর্স', en: 'Resources' },
  about: { bn: 'আমাদের সম্পর্কে', en: 'About' },
  contact: { bn: 'যোগাযোগ', en: 'Contact' },
  faq: { bn: 'জিজ্ঞাসা', en: 'FAQ' },
  portal: { bn: 'স্টুডেন্ট পোর্টাল', en: 'Student Portal' },
  dashboard: { bn: 'ড্যাশবোর্ড', en: 'Dashboard' },
  login: { bn: 'লগইন', en: 'Login' },
  signUp: { bn: 'সাইন আপ', en: 'Sign up' },
  logout: { bn: 'লগআউট', en: 'Logout' },
  enroll: { bn: 'ভর্তি হোন', en: 'Enroll' },
  menuLabel: { bn: 'মেনু খুলুন', en: 'Open menu' },
  closeMenuLabel: { bn: 'মেনু বন্ধ করুন', en: 'Close menu' },
  langSwitchToEn: 'EN',
  langSwitchToBn: 'বাংলা',
  themeLight: { bn: 'লাইট মোড', en: 'Light' },
  themeDark: { bn: 'ডার্ক নেভি', en: 'Dark Navy' },
};

// ----------------------------------------------------------------------------
// SECTION 2: HERO (Split Hero + Centered Stat Pills)
// ----------------------------------------------------------------------------
export const LANDING_HERO = {
  pageTitle: {
    bn: 'EDUVERSE — এইচএসসি ও এডমিশন কোচিং | আপনার ভবিষ্যৎ, আপনার ক্যাম্পাস',
    en: 'EDUVERSE — HSC & Admission Coaching | Your Future. Your Campus.',
  },
  pageDescription: {
    bn: 'বাংলাদেশের মেডিকেল, ইঞ্জিনিয়ারিং, বিশ্ববিদ্যালয় এবং এইচএসসি শিক্ষার্থীদের জন্য সুসংগঠিত কোর্স, টাইমড মডেল টেস্ট এবং এআই-সহায়তায় ডিজিটাল প্রস্তুতি।',
    en: 'Structured courses, timed negative-marking model tests, and bilingual AI study support for Medical, Engineering, University, and HSC students in Bangladesh.',
  },
  eyebrow: {
    bn: 'এইচএসসি ও ভর্তি প্রস্তুতি · বাংলাদেশ',
    en: 'HSC & Admission Preparation · Bangladesh',
  },
  headline: {
    bn: 'সঠিক দিকনির্দেশনায় শুরু হোক তোমার স্বপ্নের ক্যাম্পাসের প্রস্তুতি',
    en: 'Start Your Dream Campus Journey With Structured Preparation.',
  },
  subtext: {
    bn: 'মেডিকেল, ইঞ্জিনিয়ারিং, বিশ্ববিদ্যালয় এবং এইচএসসি বিজ্ঞানের প্রতিটি অধ্যায় সহজ পাঠ, মডেল টেস্ট ও স্মার্ট বিশ্লেষণে গুছিয়ে নাও।',
    en: 'Master Medical, Engineering, University, and HSC Science chapters with structured lessons, timed exams, and instant analytics.',
  },
  benefits: [
    {
      bn: 'অধ্যায়ভিত্তিক ভিডিও ক্লাস ও সাজানো পিডিএফ নোট',
      en: 'Chapter-wise video lessons & structured PDF notes',
    },
    {
      bn: 'নেগেটিভ মার্কিংসহ টাইমড মডেল টেস্ট ও ফলাফল বিশ্লেষণ',
      en: 'Timed model tests with -0.25 negative marking & analytics',
    },
    {
      bn: 'বাংলা ও ইংরেজিতে এআই টিউটর ও ধাপে ধাপে প্রশ্ন সমাধান',
      en: 'Bilingual AI Tutor & step-by-step MCQ explanations',
    },
  ],
  primaryCta: {
    bn: 'কোর্স দেখুন',
    en: 'View Courses',
  },
  secondaryCta: {
    bn: 'ফ্রি মডেল টেস্ট',
    en: 'Free Model Test',
  },
  photoPlaceholder: {
    photoUrl: '/assets/aistudio/FB_IMG_1796908961762_c27b3db0.jpg',
    badge: {
      bn: '[TEACHER / CLASSROOM PHOTO]',
      en: '[TEACHER / CLASSROOM PHOTO]',
    },
    title: {
      bn: 'EDUVERSE শিক্ষক ও মেন্টর পরিচিতি',
      en: 'EDUVERSE Teacher & Mentor Portrait',
    },
    hint: {
      bn: 'landingData.ts ফাইলের photoUrl ফিল্ডে ছবির লিংক দিন',
      en: 'Set photoUrl inside src/data/landingData.ts',
    },
  },
  // Apar's-style centered highlight pills (using placeholders for counts)
  statPills: [
    {
      value: '[NUMBER]+',
      label: { bn: 'সফল শিক্ষার্থী', en: 'Successful Students' },
    },
    {
      value: '[NUMBER]+',
      label: { bn: 'অধ্যায়ভিত্তিক মডেল টেস্ট', en: 'Chapter Model Tests' },
    },
    {
      value: '[NUMBER]+',
      label: { bn: 'অভিজ্ঞ মেন্টর', en: 'Subject Mentors' },
    },
    {
      value: 'EN / বাংলা',
      label: { bn: 'বাইলিঙ্গুয়াল পোর্টাল', en: 'Bilingual Portal' },
    },
  ],
};

// ----------------------------------------------------------------------------
// SECTION 3: RESULTS BANNER SLIDER (Udvash-inspired bold banner)
// ----------------------------------------------------------------------------
export interface ResultsSlide {
  id: string;
  trackTag: BilingualText;
  bigNumber: string;
  headline: BilingualText;
  subline: BilingualText;
}

export const LANDING_RESULTS_SECTION = {
  heading: { bn: 'সাফল্যের চিত্র', en: 'Proven Track Record' },
  ctaLabel: { bn: 'ফলাফল পাতা দেখুন', en: 'View Results Page' },
  prevLabel: { bn: 'পূর্ববর্তী ফলাফল', en: 'Previous slide' },
  nextLabel: { bn: 'পরবর্তী ফলাফল', en: 'Next slide' },
};

export const LANDING_RESULTS_SLIDES: ResultsSlide[] = [
  {
    id: 'res_med',
    trackTag: {
      bn: 'মেডিকেল ভর্তি পরীক্ষা · [YEAR]',
      en: 'Medical Admission · [YEAR]',
    },
    bigNumber: '[NUMBER]+',
    headline: {
      bn: 'সরকারি মেডিকেল ও ডেন্টাল কলেজে সুযোগপ্রাপ্ত শিক্ষার্থী',
      en: 'Students Selected in Public Medical & Dental Colleges',
    },
    subline: {
      bn: '[RESULT NOTE PLACEHOLDER — যেমন: মেধাতালিকায় শীর্ষ স্থানে অবস্থান]',
      en: '[RESULT NOTE PLACEHOLDER — e.g. Top merit positions nationwide]',
    },
  },
  {
    id: 'res_eng',
    trackTag: {
      bn: 'ইঞ্জিনিয়ারিং ভর্তি পরীক্ষা · [YEAR]',
      en: 'Engineering Admission · [YEAR]',
    },
    bigNumber: '[NUMBER]+',
    headline: {
      bn: 'বুয়েট, কুয়েট, রুয়েট ও চুয়েটে চান্সপ্রাপ্ত শিক্ষার্থী',
      en: 'Students Admitted to BUET, KUET, RUET & CUET',
    },
    subline: {
      bn: '[RESULT NOTE PLACEHOLDER — প্রকৌশল ভর্তি সাফল্যের বিবরণ]',
      en: '[RESULT NOTE PLACEHOLDER — Engineering admission summary]',
    },
  },
  {
    id: 'res_uni',
    trackTag: {
      bn: 'বিশ্ববিদ্যালয় ক/খ/গুচ্ছ · [YEAR]',
      en: 'University Ka / GST · [YEAR]',
    },
    bigNumber: '[NUMBER]+',
    headline: {
      bn: 'ঢাকা বিশ্ববিদ্যালয় ও জিএসটি গুচ্ছ মেধাতালিকায় স্থান',
      en: 'Merit Placements in Dhaka University & GST Cluster',
    },
    subline: {
      bn: '[RESULT NOTE PLACEHOLDER — বিশ্ববিদ্যালয় ভর্তি সাফল্যের বিবরণ]',
      en: '[RESULT NOTE PLACEHOLDER — University admission summary]',
    },
  },
  {
    id: 'res_hsc',
    trackTag: {
      bn: 'এইচএসসি বোর্ড ফলাফল · [YEAR]',
      en: 'HSC Board Results · [YEAR]',
    },
    bigNumber: '[NUMBER]%',
    headline: {
      bn: 'এইচএসসি বিজ্ঞান বিভাগে জিপিএ-৫ ও বোর্ড বৃত্তি সাফল্য',
      en: 'HSC Science GPA-5 & Board Scholarship Rate',
    },
    subline: {
      bn: '[RESULT NOTE PLACEHOLDER — বোর্ড পরীক্ষার ফলাফলের সারসংক্ষেপ]',
      en: '[RESULT NOTE PLACEHOLDER — HSC board result summary]',
    },
  },
];

// ----------------------------------------------------------------------------
// SECTION 4: PROGRAMS (Filter Chips + Poster-Style Cards)
// ----------------------------------------------------------------------------
export type ProgramFilterKey =
  | 'all'
  | 'medical'
  | 'engineering'
  | 'university'
  | 'hsc'
  | 'online'
  | 'offline';

export interface ProgramFilterChip {
  key: ProgramFilterKey;
  label: BilingualText;
}

export const LANDING_PROGRAMS_COPY = {
  heading: {
    bn: 'সময়োপযোগী প্রোগ্রামসমূহ',
    en: 'Programs Designed for Your Target',
  },
  subtitle: {
    bn: 'তোমার লক্ষ্য অনুযায়ী মেডিকেল, ইঞ্জিনিয়ারিং, বিশ্ববিদ্যালয় অথবা এইচএসসি প্রোগ্রাম বেছে নাও।',
    en: 'Filter by academic track or class mode to explore upcoming admission and HSC batches.',
  },
  feePrefix: { bn: 'কোর্স ফি:', en: 'Program Fee:' },
  enrollBtn: { bn: 'ভর্তি হোন', en: 'Enroll Now' },
  viewAllLink: { bn: 'সব কোর্স দেখুন', en: 'Browse Full Catalog' },
  showingCount: {
    bn: (count: number) => `${count}টি প্রোগ্রাম প্রদর্শিত হচ্ছে`,
    en: (count: number) => `Showing ${count} programs`,
  },
  emptyState: {
    bn: 'এই ফিল্টারে কোনো প্রোগ্রাম পাওয়া যায়নি।',
    en: 'No programs match this filter.',
  },
};

export const PROGRAM_FILTER_CHIPS: ProgramFilterChip[] = [
  { key: 'all', label: { bn: 'সকল', en: 'All' } },
  { key: 'medical', label: { bn: 'মেডিকেল', en: 'Medical' } },
  { key: 'engineering', label: { bn: 'ইঞ্জিনিয়ারিং', en: 'Engineering' } },
  { key: 'university', label: { bn: 'বিশ্ববিদ্যালয়', en: 'University' } },
  { key: 'hsc', label: { bn: 'এইচএসসি', en: 'HSC' } },
  { key: 'online', label: { bn: 'অনলাইন', en: 'Online' } },
  { key: 'offline', label: { bn: 'অফলাইন', en: 'Offline' } },
];

export interface LandingProgram {
  id: string;
  linkedCourseId: string;
  track: 'medical' | 'engineering' | 'university' | 'hsc';
  modes: ('online' | 'offline')[];
  posterAccent: 'teal' | 'orange' | 'indigo' | 'emerald';
  batchTag: BilingualText;
  posterBigTitle: BilingualText;
  posterSubtitle: BilingualText;
  posterModeLabel: BilingualText;
  title: BilingualText;
  features: BilingualText[];
  fee: BilingualText;
  regularFee?: BilingualText;
}

export const LANDING_PROGRAMS: LandingProgram[] = [
  {
    id: 'prog-med-admission',
    linkedCourseId: 'med-dmc-26',
    track: 'medical',
    modes: ['online', 'offline'],
    posterAccent: 'teal',
    batchTag: { bn: '[BATCH TAG · HSC ’27]', en: '[BATCH TAG · HSC ’27]' },
    posterBigTitle: { bn: 'মেডিকেল', en: 'MEDICAL' },
    posterSubtitle: { bn: 'এডমিশন প্রোগ্রাম [YEAR]', en: 'Admission Program [YEAR]' },
    posterModeLabel: { bn: 'অনলাইন / অফলাইন', en: 'Online / Offline' },
    title: {
      bn: 'মেডিকেল ও ডেন্টাল এডমিশন প্রোগ্রাম [YEAR]',
      en: 'Medical & Dental Admission Program [YEAR]',
    },
    features: [
      { bn: 'এনসিটিবি মূল বইভিত্তিক জীববিজ্ঞান, রসায়ন ও পদার্থ ক্লাস', en: 'NCTB textbook-aligned Biology, Chemistry & Physics classes' },
      { bn: '০.২৫ নেগেটিভ মার্কিংসহ ১০০ নম্বরের টাইমড মডেল টেস্ট', en: '100-MCQ timed model tests with -0.25 negative marking' },
      { bn: 'অধ্যায়ভিত্তিক পিডিএফ নোট ও মেডিকেল ইংরেজি-জিকে মডিউল', en: 'Chapter PDF notes with Medical English & GK modules' },
      { bn: 'মিস্টেক নোটবুক ও বাংলা-ইংরেজি এআই ডাউট সমাধান', en: 'Mistake notebook & bilingual AI doubt support' },
      { bn: 'অফলাইন শাখায় রুটিন অনুযায়ী ক্লাস ([BRANCH / SCHEDULE])', en: 'Scheduled offline campus batches ([BRANCH / SCHEDULE])' },
    ],
    fee: { bn: '৳ [FEE]', en: '৳ [FEE]' },
    regularFee: { bn: '৳ [REGULAR FEE]', en: '৳ [REGULAR FEE]' },
  },
  {
    id: 'prog-eng-admission',
    linkedCourseId: 'eng-buet-26',
    track: 'engineering',
    modes: ['online', 'offline'],
    posterAccent: 'orange',
    batchTag: { bn: '[BATCH TAG · HSC ’27]', en: '[BATCH TAG · HSC ’27]' },
    posterBigTitle: { bn: 'ইঞ্জিনিয়ারিং', en: 'ENGINEERING' },
    posterSubtitle: { bn: 'বুয়েট ও প্রকৌশল গুচ্ছ [YEAR]', en: 'BUET & CKRUET Track [YEAR]' },
    posterModeLabel: { bn: 'অনলাইন / অফলাইন', en: 'Online / Offline' },
    title: {
      bn: 'ইঞ্জিনিয়ারিং এডমিশন মাস্টার প্রোগ্রাম [YEAR]',
      en: 'Engineering Master Admission Program [YEAR]',
    },
    features: [
      { bn: 'পদার্থ, উচ্চতর গণিত ও রসায়নের গভীর লিখিত ও এমসিকিউ পাঠ', en: 'Deep Physics, Higher Math & Chemistry written + MCQ classes' },
      { bn: 'বুয়েট ও গুচ্ছ মানের টাইমড পরীক্ষা ও পারফরম্যান্স অ্যানালিটিক্স', en: 'Timed engineering tests with subject accuracy analytics' },
      { bn: 'অধ্যায়ভিত্তিক ফর্মুলা শিট ও রেকর্ডেড লেকচার আর্কাইভ', en: 'Chapter formula sheets & on-demand lecture archive' },
      { bn: 'স্টেপ-বাই-স্টেপ এআই এমসিকিউ এক্সপ্লেইনার', en: 'Step-by-step AI MCQ & concept explainer' },
      { bn: 'অফলাইন ব্যাচে সরাসরি পরীক্ষা ও সলভ ক্লাস ([SCHEDULE])', en: 'In-person offline batch exams & review ([SCHEDULE])' },
    ],
    fee: { bn: '৳ [FEE]', en: '৳ [FEE]' },
    regularFee: { bn: '৳ [REGULAR FEE]', en: '৳ [REGULAR FEE]' },
  },
  {
    id: 'prog-uni-admission',
    linkedCourseId: 'uni-du-ka-26',
    track: 'university',
    modes: ['online', 'offline'],
    posterAccent: 'indigo',
    batchTag: { bn: '[BATCH TAG · HSC ’27]', en: '[BATCH TAG · HSC ’27]' },
    posterBigTitle: { bn: 'ভার্সিটি ‘ক’', en: 'VARSITY KA' },
    posterSubtitle: { bn: 'ঢাবি ও জিএসটি গুচ্ছ [YEAR]', en: 'DU & GST Cluster [YEAR]' },
    posterModeLabel: { bn: 'অনলাইন / অফলাইন', en: 'Online / Offline' },
    title: {
      bn: 'ঢাকা বিশ্ববিদ্যালয় ‘ক’ ও গুচ্ছ প্রোগ্রাম [YEAR]',
      en: 'Dhaka University Ka & GST Program [YEAR]',
    },
    features: [
      { bn: 'ক্যালকুলেটর ছাড়া দ্রুত গাণিতিক সমস্যা সমাধানের কৌশল', en: 'Calculator-free numerical problem-solving techniques' },
      { bn: 'এমসিকিউ ও সংক্ষিপ্ত লিখিত পরীক্ষার সমন্বিত অনুশীলন', en: 'Combined MCQ & short-written exam practice' },
      { bn: 'বিজ্ঞান বিষয়গুলোর পাশাপাশি বাংলা ও ইংরেজি মডিউল', en: 'Core science modules alongside Bangla & English prep' },
      { bn: 'দৈনিক স্টাডি প্ল্যানার ও দুর্বল অধ্যায় ট্র্যাকিং', en: 'Daily study planner & weak-topic tracking' },
    ],
    fee: { bn: '৳ [FEE]', en: '৳ [FEE]' },
    regularFee: { bn: '৳ [REGULAR FEE]', en: '৳ [REGULAR FEE]' },
  },
  {
    id: 'prog-hsc-academic',
    linkedCourseId: 'hsc-26-foundation',
    track: 'hsc',
    modes: ['online', 'offline'],
    posterAccent: 'emerald',
    batchTag: { bn: '[BATCH TAG · HSC ’26/’27]', en: '[BATCH TAG · HSC ’26/’27]' },
    posterBigTitle: { bn: 'এইচএসসি', en: 'HSC SCIENCE' },
    posterSubtitle: { bn: '১ম ও ২য় পত্র একাডেমিক', en: '1st & 2nd Paper Mastery' },
    posterModeLabel: { bn: 'অনলাইন / অফলাইন', en: 'Online / Offline' },
    title: {
      bn: 'এইচএসসি বিজ্ঞান একাডেমিক কমপ্লিট ব্যাচ',
      en: 'HSC Science Complete Academic Batch',
    },
    features: [
      { bn: 'পদার্থ, রসায়ন, গণিত ও জীববিজ্ঞান ১ম ও ২য় পত্র পূর্ণ সিলেবাস', en: 'Full 1st & 2nd Paper Physics, Chemistry, Math & Biology' },
      { bn: 'বোর্ড সৃজনশীল (CQ) ও এমসিকিউ ভিত্তি মজবুতকরণ', en: 'Board Creative Question (CQ) & MCQ mastery' },
      { bn: 'কোর্স থেকে অধ্যায় ও মডিউলভিত্তিক ধাপে ধাপে অনুশীলন', en: 'Structured Subject → Chapter → Module progression' },
      { bn: 'বোর্ড পরীক্ষার পাশাপাশি শুরুর অ্যাডমিশন প্রস্তুতি', en: 'Early admission bridge built into board chapters' },
    ],
    fee: { bn: '৳ [FEE]', en: '৳ [FEE]' },
    regularFee: { bn: '৳ [REGULAR FEE]', en: '৳ [REGULAR FEE]' },
  },
  {
    id: 'prog-med-model-test',
    linkedCourseId: 'med-grand-test-pack',
    track: 'medical',
    modes: ['online'],
    posterAccent: 'teal',
    batchTag: { bn: '[BATCH TAG · EXAM SERIES]', en: '[BATCH TAG · EXAM SERIES]' },
    posterBigTitle: { bn: 'মেডিকেল টেস্ট', en: 'MED TESTS' },
    posterSubtitle: { bn: 'গ্র্যান্ড মডেল টেস্ট সিরিজ', en: 'Grand Model Test Series' },
    posterModeLabel: { bn: 'শুধুমাত্র অনলাইন', en: 'Online Only' },
    title: {
      bn: 'মেডিকেল ৫০টি গ্র্যান্ড মডেল টেস্ট প্যাক',
      en: 'Medical 50 Grand Model Test Pack',
    },
    features: [
      { bn: 'পূর্ণ সিলেবাসে ১০০ নম্বরের ৫০টি টাইমড অনলাইন পরীক্ষা', en: '50 timed full-syllabus 100-MCQ online tests' },
      { bn: 'প্রতিটি পরীক্ষার পর তাৎক্ষণিক স্কোর ও পারসেন্টাইল বিশ্লেষণ', en: 'Instant score, accuracy & percentile breakdown' },
      { bn: 'ভুল উত্তরের স্বয়ংক্রিয় মিস্টেক রিভিশন তালিকা', en: 'Automatic mistake review queue for missed questions' },
      { bn: 'এআই টিউটরের মাধ্যমে প্রতিটি প্রশ্নের বিস্তারিত ব্যাখ্যা', en: 'Detailed AI Tutor breakdown for tricky questions' },
    ],
    fee: { bn: '৳ [FEE]', en: '৳ [FEE]' },
  },
  {
    id: 'prog-eng-crash',
    linkedCourseId: 'eng-crash-rev',
    track: 'engineering',
    modes: ['offline'],
    posterAccent: 'orange',
    batchTag: { bn: '[BATCH TAG · OFFLINE]', en: '[BATCH TAG · OFFLINE]' },
    posterBigTitle: { bn: 'ক্র্যাশ রিভিশন', en: 'CRASH BATCH' },
    posterSubtitle: { bn: 'ইঞ্জিনিয়ারিং চূড়ান্ত প্রস্তুতি', en: 'Engineering Final Sprint' },
    posterModeLabel: { bn: 'অফলাইন ব্যাচ', en: 'Offline Batch' },
    title: {
      bn: 'ইঞ্জিনিয়ারিং ফাইনাল রিভিশন (অফলাইন ব্যাচ)',
      en: 'Engineering Final Revision (Offline Batch)',
    },
    features: [
      { bn: 'গুরুত্বপূর্ণ অধ্যায়গুলোর দ্রুত রিভিশন ও প্রশ্ন সমাধান', en: 'High-weightage chapter sprints & problem solving' },
      { bn: 'অফলাইন সেন্টারে নির্ধারিত সময়ে অনুশীলন পরীক্ষা ([SCHEDULE])', en: 'Scheduled in-person practice exams ([SCHEDULE])' },
      { bn: 'ডিজিটাল পোর্টালে ফর্মুলা শিট ও প্র্যাকটিস সেট অ্যাক্সেস', en: 'Digital portal access to formula sheets & practice sets' },
      { bn: 'মেন্টরদের সরাসরি দিকনির্দেশনা ([BRANCH ADDRESS])', en: 'In-person mentor guidance at ([BRANCH ADDRESS])' },
    ],
    fee: { bn: '৳ [FEE]', en: '৳ [FEE]' },
  },
];

// ----------------------------------------------------------------------------
// SECTION 5: WHY US (3-4 Cards — Strictly Existing Features Only)
// ----------------------------------------------------------------------------
export const LANDING_WHY_US_COPY = {
  heading: {
    bn: 'কেন EDUVERSE বেছে নেবে?',
    en: 'Why Students Choose EDUVERSE',
  },
  subtitle: {
    bn: 'লেকচার দেখা থেকে শুরু করে টাইমড পরীক্ষা ও ভুল সংশোধন—সবকিছু এক প্ল্যাটফর্মে।',
    en: 'From structured chapter lessons to timed exams and mistake review—built into one focused workflow.',
  },
};

export interface WhyUsCard {
  id: string;
  iconName: 'layers' | 'clock' | 'sparkles' | 'target';
  title: BilingualText;
  description: BilingualText;
}

export const LANDING_WHY_US_CARDS: WhyUsCard[] = [
  {
    id: 'why-structured',
    iconName: 'layers',
    title: {
      bn: 'সুসংগঠিত অধ্যায়ভিত্তিক কোর্স',
      en: 'Structured Chapter Pathway',
    },
    description: {
      bn: 'প্রতিটি কোর্স বিষয়, অধ্যায় ও মডিউল অনুযায়ী সাজানো—ভিডিও ক্লাসের সাথে আছে পিডিএফ নোট ও কুইজ।',
      en: 'Every batch is organized by Subject, Chapter, and Module with video lessons, PDF notes, and quizzes.',
    },
  },
  {
    id: 'why-exams',
    iconName: 'clock',
    title: {
      bn: 'রিয়েল এক্সাম সিমুলেশন',
      en: 'Timed Negative-Marking Exams',
    },
    description: {
      bn: 'কাউন্টডাউন টাইমার, প্রশ্ন ফ্ল্যাগিং ও ০.২৫ নেগেটিভ মার্কিংসহ আসল ভর্তি পরীক্ষার পরিবেশে অনুশীলন।',
      en: 'Practice with a live countdown timer, question review palette, and -0.25 negative marking.',
    },
  },
  {
    id: 'why-ai',
    iconName: 'sparkles',
    title: {
      bn: 'বাংলা-ইংরেজি এআই টিউটর',
      en: 'Bilingual AI Study Tutor',
    },
    description: {
      bn: 'কঠিন কনসেপ্ট বা যেকোনো এমসিকিউর ধাপে ধাপে ব্যাখ্যা পাও বাংলা কিংবা ইংরেজিতে, সাথে সাথেই।',
      en: 'Get instant Bangla or English concept explanations and step-by-step MCQ breakdowns inside the portal.',
    },
  },
  {
    id: 'why-planner',
    iconName: 'target',
    title: {
      bn: 'স্টাডি প্ল্যানার ও মিস্টেক রিভিউ',
      en: 'Planner & Mistake Notebook',
    },
    description: {
      bn: 'দৈনিক পড়ার রুটিন সাজাও এবং ভুল করা প্রশ্নগুলো আলাদাভাবে রিভিশন দিয়ে দুর্বলতা দূর করো।',
      en: 'Organize daily study tasks and track missed questions in a dedicated spaced-review queue.',
    },
  },
];

// ----------------------------------------------------------------------------
// SECTION 6: TEACHERS (Photo, Name, Qualification, Experience — All Placeholders)
// ----------------------------------------------------------------------------
export const LANDING_TEACHERS_COPY = {
  heading: {
    bn: 'আমাদের শিক্ষকমণ্ডলী',
    en: 'Meet Our Teachers',
  },
  subtitle: {
    bn: 'মেডিকেল, ইঞ্জিনিয়ারিং, বিশ্ববিদ্যালয় ও এইচএসসি বিভাগের অভিজ্ঞ শিক্ষক ও মেন্টরবৃন্দ।',
    en: 'Subject specialists mentoring Medical, Engineering, University, and HSC candidates.',
  },
  viewAll: {
    bn: 'সকল শিক্ষক দেখুন',
    en: 'View All Teachers',
  },
  photoLabel: {
    bn: '[TEACHER PHOTO]',
    en: '[TEACHER PHOTO]',
  },
  qualificationLabel: {
    bn: 'যোগ্যতা:',
    en: 'Qualification:',
  },
  experienceLabel: {
    bn: 'অভিজ্ঞতা:',
    en: 'Experience:',
  },
};

export interface LandingTeacher {
  id: string;
  photoUrl: string;
  name: BilingualText;
  subject: BilingualText;
  qualification: BilingualText;
  experience: BilingualText;
}

export const LANDING_TEACHERS: LandingTeacher[] = [
  {
    id: 't1',
    photoUrl: '',
    name: { bn: '[TEACHER NAME 01]', en: '[TEACHER NAME 01]' },
    subject: { bn: 'পদার্থবিজ্ঞান', en: 'Physics' },
    qualification: {
      bn: '[QUALIFICATION — যেমন: বি.এসসি (ইঞ্জি.), বুয়েট]',
      en: '[QUALIFICATION — e.g. B.Sc. Engg., BUET]',
    },
    experience: {
      bn: '[NUMBER] বছরের অভিজ্ঞতা',
      en: '[NUMBER] Years Experience',
    },
  },
  {
    id: 't2',
    photoUrl: '',
    name: { bn: '[TEACHER NAME 02]', en: '[TEACHER NAME 02]' },
    subject: { bn: 'জীববিজ্ঞান', en: 'Biology' },
    qualification: {
      bn: '[QUALIFICATION — যেমন: এমবিবিএস, ডিএমসি]',
      en: '[QUALIFICATION — e.g. MBBS, DMC]',
    },
    experience: {
      bn: '[NUMBER] বছরের অভিজ্ঞতা',
      en: '[NUMBER] Years Experience',
    },
  },
  {
    id: 't3',
    photoUrl: '',
    name: { bn: '[TEACHER NAME 03]', en: '[TEACHER NAME 03]' },
    subject: { bn: 'রসায়ন', en: 'Chemistry' },
    qualification: {
      bn: '[QUALIFICATION — যেমন: অনার্স/মাস্টার্স, ঢাকা বিশ্ববিদ্যালয়]',
      en: '[QUALIFICATION — e.g. B.Sc. / M.S., Dhaka University]',
    },
    experience: {
      bn: '[NUMBER] বছরের অভিজ্ঞতা',
      en: '[NUMBER] Years Experience',
    },
  },
  {
    id: 't4',
    photoUrl: '',
    name: { bn: '[TEACHER NAME 04]', en: '[TEACHER NAME 04]' },
    subject: { bn: 'উচ্চতর গণিত', en: 'Higher Math' },
    qualification: {
      bn: '[QUALIFICATION — বিশ্ববিদ্যালয় ও ডিগ্রি]',
      en: '[QUALIFICATION — University & Degree]',
    },
    experience: {
      bn: '[NUMBER] বছরের অভিজ্ঞতা',
      en: '[NUMBER] Years Experience',
    },
  },
];

// ----------------------------------------------------------------------------
// SECTION 7: STUDENT SUCCESS STORIES (Placeholders Only)
// ----------------------------------------------------------------------------
export const LANDING_STORIES_COPY = {
  heading: {
    bn: 'শিক্ষার্থীদের সাফল্যের গল্প',
    en: 'Student Success Stories',
  },
  subtitle: {
    bn: 'প্রাক্তন ও বর্তমান শিক্ষার্থীদের প্রস্তুতির বাস্তব অভিজ্ঞতা (যাচাইকৃত তথ্য যুক্ত করুন)।',
    en: 'Verified student experiences and admission journeys (replace placeholders with real feedback).',
  },
  photoLabel: { bn: '[PHOTO]', en: '[PHOTO]' },
};

export interface LandingStory {
  id: string;
  photoUrl: string;
  studentName: BilingualText;
  achievement: BilingualText;
  batch: BilingualText;
  quote: BilingualText;
}

export const LANDING_STORIES: LandingStory[] = [
  {
    id: 'story-1',
    photoUrl: '',
    studentName: { bn: '[STUDENT NAME 01]', en: '[STUDENT NAME 01]' },
    achievement: {
      bn: '[INSTITUTION / MERIT POSITION — যেমন: DMC / মেধাক্রম]',
      en: '[INSTITUTION / MERIT POSITION — e.g. DMC / Merit Rank]',
    },
    batch: { bn: 'মেডিকেল ব্যাচ · [YEAR]', en: 'Medical Batch · [YEAR]' },
    quote: {
      bn: '[STUDENT TESTIMONIAL PLACEHOLDER — শিক্ষার্থীর বাস্তব অভিজ্ঞতা ও মন্তব্য এখানে লিখুন।]',
      en: '[STUDENT TESTIMONIAL PLACEHOLDER — Add verified student quote here.]',
    },
  },
  {
    id: 'story-2',
    photoUrl: '',
    studentName: { bn: '[STUDENT NAME 02]', en: '[STUDENT NAME 02]' },
    achievement: {
      bn: '[INSTITUTION / MERIT POSITION — যেমন: BUET / মেধাক্রম]',
      en: '[INSTITUTION / MERIT POSITION — e.g. BUET / Merit Rank]',
    },
    batch: { bn: 'ইঞ্জিনিয়ারিং ব্যাচ · [YEAR]', en: 'Engineering Batch · [YEAR]' },
    quote: {
      bn: '[STUDENT TESTIMONIAL PLACEHOLDER — শিক্ষার্থীর বাস্তব অভিজ্ঞতা ও মন্তব্য এখানে লিখুন।]',
      en: '[STUDENT TESTIMONIAL PLACEHOLDER — Add verified student quote here.]',
    },
  },
  {
    id: 'story-3',
    photoUrl: '',
    studentName: { bn: '[STUDENT NAME 03]', en: '[STUDENT NAME 03]' },
    achievement: {
      bn: '[INSTITUTION / MERIT POSITION — যেমন: ঢাবি ক ইউনিট]',
      en: '[INSTITUTION / MERIT POSITION — e.g. DU Ka Unit]',
    },
    batch: { bn: 'বিশ্ববিদ্যালয় ব্যাচ · [YEAR]', en: 'University Batch · [YEAR]' },
    quote: {
      bn: '[STUDENT TESTIMONIAL PLACEHOLDER — শিক্ষার্থীর বাস্তব অভিজ্ঞতা ও মন্তব্য এখানে লিখুন।]',
      en: '[STUDENT TESTIMONIAL PLACEHOLDER — Add verified student quote here.]',
    },
  },
];

// ----------------------------------------------------------------------------
// SECTION 8: FAQ (Bilingual, Truthful to Codebase)
// ----------------------------------------------------------------------------
export const LANDING_FAQ_COPY = {
  heading: {
    bn: 'সাধারণ জিজ্ঞাসা (FAQ)',
    en: 'Frequently Asked Questions',
  },
  subtitle: {
    bn: 'কোর্স, পরীক্ষা পদ্ধতি, মোবাইল ব্যবহার এবং ভর্তি প্রক্রিয়া সম্পর্কে জরুরি প্রশ্নোত্তর।',
    en: 'Clear answers about courses, model tests, mobile access, and enrollment.',
  },
  viewAll: {
    bn: 'সব প্রশ্নোত্তর দেখুন',
    en: 'Open Full FAQ',
  },
};

export interface LandingFaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const LANDING_FAQS: LandingFaqItem[] = [
  {
    id: 'faq-1',
    question: {
      bn: 'EDUVERSE-এ কোর্সগুলো কীভাবে সাজানো হয়েছে?',
      en: 'How are the courses structured on EDUVERSE?',
    },
    answer: {
      bn: 'প্রতিটি প্রোগ্রাম বিষয় → অধ্যায় → মডিউল → লেসন ক্রমে সাজানো। প্রতিটি লেসনের সাথে ভিডিও ক্লাস, পিডিএফ নোট এবং অধ্যায়ভিত্তিক কুইজ অনুশীলনের সুবিধা রয়েছে।',
      en: 'Every program follows a Subject → Chapter → Module → Lesson pathway, pairing structured video lessons with downloadable PDF study notes and chapter quizzes.',
    },
  },
  {
    id: 'faq-2',
    question: {
      bn: 'অনলাইন মডেল টেস্টে কি নেগেটিভ মার্কিং থাকে?',
      en: 'Do model tests include negative marking?',
    },
    answer: {
      bn: 'হ্যাঁ। আমাদের পরীক্ষা পোর্টালে নির্ধারিত সময় (কাউন্টডাউন টাইমার) এবং প্রতিটি ভুল উত্তরের জন্য -০.২৫ নেগেটিভ মার্কিংসহ পরীক্ষা দেওয়ার সুযোগ রয়েছে, সাথে তাৎক্ষণিক স্কোর ও বিষয়ভিত্তিক বিশ্লেষণ পাওয়া যায়।',
      en: 'Yes. The exam portal includes a live countdown timer, question review palette, and -0.25 negative marking simulation with instant score and subject accuracy breakdowns.',
    },
  },
  {
    id: 'faq-3',
    question: {
      bn: 'মোবাইল ফোন থেকে কি সব ক্লাস ও পরীক্ষা দেওয়া যাবে?',
      en: 'Can I attend classes and take model tests from a mobile phone?',
    },
    answer: {
      bn: 'অবশ্যই। EDUVERSE সম্পূর্ণ মোবাইল-বান্ধব ওয়েব প্ল্যাটফর্ম—যেকোনো স্মার্টফোনের ব্রাউজার থেকেই ক্লাস দেখা, নোট পড়া, মডেল টেস্ট দেওয়া এবং এআই টিউটর ব্যবহার করা যায়।',
      en: 'Yes. EDUVERSE is built mobile-first so you can watch lessons, read notes, take timed model tests, and use the AI Tutor directly from any phone browser.',
    },
  },
  {
    id: 'faq-4',
    question: {
      bn: 'এআই টিউটর কীভাবে শিক্ষার্থীদের সাহায্য করে?',
      en: 'How does the AI Tutor help students?',
    },
    answer: {
      bn: 'স্টুডেন্ট পোর্টালের এআই টিউটরের মাধ্যমে বাংলা বা ইংরেজিতে যেকোনো পদার্থ, রসায়ন, জীববিজ্ঞান বা গণিতের প্রশ্ন করা যায় এবং এমসিকিউ প্রশ্নের অপশন-ভিত্তিক ব্যাখ্যা পাওয়া যায়।',
      en: 'Inside the Student Portal, the AI Tutor answers Physics, Chemistry, Biology, and Math doubts in Bangla or English and explains MCQs option by option.',
    },
  },
  {
    id: 'faq-5',
    question: {
      bn: 'কীভাবে একটি কোর্স বা ফ্রি মডেল টেস্ট শুরু করব?',
      en: 'How do I enroll in a course or try a free model test?',
    },
    answer: {
      bn: 'আপনি “ভর্তি হোন” বাটনে ক্লিক করে অ্যাকাউন্ট তৈরি করতে পারেন অথবা যেকোনো প্রোগ্রামের “কোর্স বিস্তারিত” পাতায় গিয়ে ডেমো ওয়ার্কস্পেসে কোর্স আনলক করে পরীক্ষা ও লেসন দেখতে পারেন।',
      en: 'Click "Enroll" to create an account, or open any program page to unlock it in the Student Portal and try the interactive lessons and timed MCQ tests right away.',
    },
  },
];

// ----------------------------------------------------------------------------
// SECTION 9: FOOTER (Phone, WhatsApp, Address, Social Links — Placeholders)
// ----------------------------------------------------------------------------
export const LANDING_FOOTER = {
  tagline: {
    bn: 'আপনার ভবিষ্যৎ। আপনার ক্যাম্পাস।',
    en: 'Your Future. Your Campus.',
  },
  description: {
    bn: 'বাংলাদেশের এইচএসসি, মেডিকেল, ইঞ্জিনিয়ারিং এবং বিশ্ববিদ্যালয় ভর্তিচ্ছু শিক্ষার্থীদের জন্য সুসংগঠিত ডিজিটাল কোচিং প্ল্যাটফর্ম।',
    en: 'Structured HSC, Medical, Engineering, and University admission coaching platform for students across Bangladesh.',
  },
  quickLinksTitle: { bn: 'গুরুত্বপূর্ণ লিংক', en: 'Quick Links' },
  contactTitle: { bn: 'যোগাযোগ ও ঠিকানা', en: 'Contact & Campus' },
  socialTitle: { bn: 'সোশ্যাল মিডিয়া', en: 'Social Links' },
  phoneLabel: { bn: 'ফোন', en: 'Phone' },
  phoneValue: '[PHONE NUMBER]',
  whatsappLabel: { bn: 'হোয়াটসঅ্যাপ', en: 'WhatsApp' },
  whatsappValue: '[WHATSAPP NUMBER]',
  addressLabel: { bn: 'ঠিকানা', en: 'Address' },
  addressValue: {
    bn: '[COACHING ADDRESS — আপনার কোচিং সেন্টারের ঠিকানা লিখুন]',
    en: '[COACHING ADDRESS — Enter your coaching center address]',
  },
  emailLabel: { bn: 'ইমেইল', en: 'Email' },
  emailValue: '[EMAIL ADDRESS]',
  socialLinks: [
    { id: 'fb', label: 'Facebook', placeholder: '[FACEBOOK URL]', href: '/contact' },
    { id: 'yt', label: 'YouTube', placeholder: '[YOUTUBE URL]', href: '/contact' },
    { id: 'ig', label: 'Instagram', placeholder: '[INSTAGRAM URL]', href: '/contact' },
    { id: 'tg', label: 'Telegram', placeholder: '[TELEGRAM URL]', href: '/contact' },
  ],
  legal: {
    copyright: {
      bn: '© ২০২৬ EDUVERSE। সর্বস্বত্ব সংরক্ষিত।',
      en: '© 2026 EDUVERSE. All rights reserved.',
    },
    privacy: { bn: 'গোপনীয়তা নীতি', en: 'Privacy Policy' },
    terms: { bn: 'শর্তাবলি', en: 'Terms & Conditions' },
    refund: { bn: 'রিফান্ড নীতি', en: 'Refund Policy' },
  },
};
