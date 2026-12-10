import React, { useCallback, useEffect, useState } from 'react';
import { BookOpen, Loader2, Pencil, Plus, Sparkles, Trash2, Video } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  deleteCourseFromFirestore,
  deleteLessonFromFirestore,
  fetchLessonsForCourse,
  importStarterCoursesAndLessons,
  saveCourseToFirestore,
  saveLessonToFirestore,
} from '../../services/courseService';
import { FirestoreCourse, FirestoreLesson } from '../../types/eduverse';

export function AdminCourseManager() {
  const { user, language, courses, coursesLoading, refreshCourses, pushToast } = useApp();
  const isBn = language === 'bn';
  const isStaff = user?.role === 'admin' || user?.role === 'teacher';

  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [lessons, setLessons] = useState<FirestoreLesson[]>([]);
  const [loadingLessons, setLoadingLessons] = useState(false);
  const [seeding, setSeeding] = useState(false);

  // Course form
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [courseFormOpen, setCourseFormOpen] = useState(false);
  const [cTitle, setCTitle] = useState('');
  const [cTitleBn, setCTitleBn] = useState('');
  const [cCategory, setCCategory] = useState('engineering');
  const [cPrice, setCPrice] = useState('3500');
  const [cDesc, setCDesc] = useState('');
  const [cPublished, setCPublished] = useState(true);
  const [savingCourse, setSavingCourse] = useState(false);

  // Lesson form
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [lTitle, setLTitle] = useState('');
  const [lTitleBn, setLTitleBn] = useState('');
  const [lVideoUrl, setLVideoUrl] = useState('');
  const [lOrder, setLOrder] = useState('1');
  const [savingLesson, setSavingLesson] = useState(false);

  useEffect(() => {
    if (!selectedCourseId && courses.length > 0) {
      setSelectedCourseId(courses[0].id);
    } else if (selectedCourseId && courses.length > 0 && !courses.some((c) => c.id === selectedCourseId)) {
      setSelectedCourseId(courses[0].id);
    }
  }, [courses, selectedCourseId]);

  const loadLessons = useCallback(async (courseId: string) => {
    if (!courseId || !isStaff) {
      setLessons([]);
      return;
    }
    setLoadingLessons(true);
    try {
      const list = await fetchLessonsForCourse(courseId);
      setLessons(list);
      if (!editingLessonId) {
        setLOrder(String(list.length + 1));
      }
    } finally {
      setLoadingLessons(false);
    }
  }, [isStaff, editingLessonId]);

  useEffect(() => {
    if (selectedCourseId) {
      void loadLessons(selectedCourseId);
    }
  }, [selectedCourseId, loadLessons]);

  if (!user || !isStaff) return null;

  const openNewCourseForm = () => {
    setEditingCourseId(null);
    setCTitle('');
    setCTitleBn('');
    setCCategory('engineering');
    setCPrice('3500');
    setCDesc('');
    setCPublished(true);
    setCourseFormOpen(true);
  };

  const openEditCourseForm = (c: FirestoreCourse) => {
    setEditingCourseId(c.id);
    setCTitle(c.title);
    setCTitleBn(c.titleBn ?? '');
    setCCategory(c.category);
    setCPrice(String(c.price));
    setCDesc(c.description);
    setCPublished(c.isPublished);
    setCourseFormOpen(true);
  };

  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cTitle.trim()) return;
    setSavingCourse(true);
    try {
      const id = await saveCourseToFirestore(
        {
          id: editingCourseId ?? undefined,
          title: cTitle,
          titleBn: cTitleBn,
          category: cCategory,
          price: Number(cPrice) || 0,
          description: cDesc,
          isPublished: cPublished,
        },
        !editingCourseId
      );
      await refreshCourses();
      setSelectedCourseId(id);
      setCourseFormOpen(false);
      pushToast(
        isBn ? 'কোর্স Firestore-এ সংরক্ষণ হয়েছে' : 'Course saved to Firestore',
        'success'
      );
    } finally {
      setSavingCourse(false);
    }
  };

  const handleDeleteCourse = async (courseId: string) => {
    await deleteCourseFromFirestore(courseId);
    await refreshCourses();
    pushToast(isBn ? 'কোর্স মুছে ফেলা হয়েছে' : 'Course deleted', 'info');
  };

  const handleSaveLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourseId || !lTitle.trim()) return;
    setSavingLesson(true);
    try {
      await saveLessonToFirestore(
        {
          id: editingLessonId ?? undefined,
          courseId: selectedCourseId,
          title: lTitle,
          titleBn: lTitleBn,
          videoUrl: lVideoUrl,
          order: Number(lOrder) || 1,
        },
        !editingLessonId
      );
      setEditingLessonId(null);
      setLTitle('');
      setLTitleBn('');
      setLVideoUrl('');
      await loadLessons(selectedCourseId);
      pushToast(
        isBn ? 'লেসন সংরক্ষণ হয়েছে' : 'Lesson saved to Firestore',
        'success'
      );
    } finally {
      setSavingLesson(false);
    }
  };

  const handleEditLesson = (les: FirestoreLesson) => {
    setEditingLessonId(les.id);
    setLTitle(les.title);
    setLTitleBn(les.titleBn ?? '');
    setLVideoUrl(les.videoUrl);
    setLOrder(String(les.order));
  };

  const handleDeleteLesson = async (lessonId: string) => {
    await deleteLessonFromFirestore(lessonId);
    await loadLessons(selectedCourseId);
    pushToast(isBn ? 'লেসন মুছে ফেলা হয়েছে' : 'Lesson deleted', 'info');
  };

  const handleImportStarter = async () => {
    setSeeding(true);
    try {
      await importStarterCoursesAndLessons();
      await refreshCourses();
      pushToast(
        isBn ? 'প্রাথমিক কোর্স ও লেসন Firestore-এ যুক্ত হয়েছে' : 'Starter courses & lessons added to Firestore',
        'success'
      );
    } finally {
      setSeeding(false);
    }
  };

  const selectedCourse = courses.find((c) => c.id === selectedCourseId);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] overflow-hidden">
      <div className="px-4 sm:px-5 py-4 border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#F97316]" />
            <span>
              {isBn ? 'কোর্স ও লেসন ম্যানেজার (Firestore)' : 'Course & Lesson Manager (Firestore)'}
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {isBn
              ? 'কোর্স তৈরি, প্রকাশ ও ভিডিও লেসন যুক্ত করুন।'
              : 'Create, publish, and manage courses and video lessons stored in Firestore.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {courses.length === 0 && !coursesLoading && (
            <button
              type="button"
              disabled={seeding}
              onClick={() => void handleImportStarter()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#20B8C5]/40 bg-[#20B8C5]/10 px-3 py-1.5 text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5] cursor-pointer disabled:opacity-50"
            >
              {seeding ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>
                {isBn ? 'ডেমো ক্যাটালগ যুক্ত করুন (Firestore)' : 'Import Demo Catalog (Firestore)'}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={openNewCourseForm}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white px-3 py-1.5 text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{isBn ? 'নতুন কোর্স' : 'New Course'}</span>
          </button>
        </div>
      </div>

      {/* Add/Edit Course Form */}
      {courseFormOpen && (
        <form
          onSubmit={(e) => void handleSaveCourse(e)}
          className="p-4 sm:p-5 border-b border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0B1120] space-y-3"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-slate-900 dark:text-white">
              {editingCourseId
                ? isBn
                  ? 'কোর্স সম্পাদনা করুন'
                  : 'Edit Course'
                : isBn
                ? 'নতুন কোর্স যোগ করুন'
                : 'Create New Course'}
            </h3>
            <button
              type="button"
              onClick={() => setCourseFormOpen(false)}
              className="text-xs text-slate-500 hover:underline cursor-pointer"
            >
              {isBn ? 'বাতিল' : 'Cancel'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={cTitle}
              onChange={(e) => setCTitle(e.target.value)}
              placeholder={isBn ? 'কোর্স শিরোনাম (English)' : 'Course Title (English)'}
              className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-3 py-2 text-xs text-slate-900 dark:text-white"
            />
            <input
              type="text"
              value={cTitleBn}
              onChange={(e) => setCTitleBn(e.target.value)}
              placeholder={isBn ? 'কোর্স শিরোনাম (বাংলা - ঐচ্ছিক)' : 'Bangla Title (Optional)'}
              className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-3 py-2 text-xs text-slate-900 dark:text-white"
            />
            <select
              value={cCategory}
              onChange={(e) => setCCategory(e.target.value)}
              aria-label="Course category"
              className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-3 py-2 text-xs text-slate-900 dark:text-white"
            >
              <option value="medical">Medical</option>
              <option value="engineering">Engineering</option>
              <option value="university">University</option>
              <option value="hsc">HSC</option>
            </select>
            <input
              type="number"
              min="0"
              required
              value={cPrice}
              onChange={(e) => setCPrice(e.target.value)}
              placeholder={isBn ? 'কোর্স ফি (৳)' : 'Price (BDT)'}
              className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-3 py-2 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <textarea
            rows={2}
            required
            value={cDesc}
            onChange={(e) => setCDesc(e.target.value)}
            placeholder={isBn ? 'কোর্সের সংক্ষিপ্ত বিবরণ...' : 'Course description...'}
            className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-3 py-2 text-xs text-slate-900 dark:text-white"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={cPublished}
                onChange={(e) => setCPublished(e.target.checked)}
                className="w-4 h-4 accent-[#20B8C5]"
              />
              <span>{isBn ? 'পাবলিশ করুন (সবার জন্য দৃশ্যমান)' : 'Published (visible in catalog)'}</span>
            </label>

            <button
              type="submit"
              disabled={savingCourse}
              className="rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              {savingCourse
                ? isBn
                  ? 'সংরক্ষণ হচ্ছে...'
                  : 'Saving...'
                : isBn
                ? 'কোর্স সংরক্ষণ করুন'
                : 'Save Course'}
            </button>
          </div>
        </form>
      )}

      {/* Courses List + Selected Course Lesson Editor */}
      <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Courses */}
        <div className="lg:col-span-5 space-y-2 max-h-96 overflow-y-auto pr-1">
          {coursesLoading ? (
            <p className="text-xs text-slate-500 py-4">{isBn ? 'লোড হচ্ছে...' : 'Loading courses...'}</p>
          ) : courses.length === 0 ? (
            <p className="text-xs text-slate-500 py-4">
              {isBn
                ? 'এখনো কোনো কোর্স তৈরি করা হয়নি।'
                : 'No courses in Firestore yet.'}
            </p>
          ) : (
            courses.map((c) => {
              const active = c.id === selectedCourseId;
              return (
                <div
                  key={c.id}
                  className={`rounded-lg border p-3 transition-colors ${
                    active
                      ? 'border-[#20B8C5] bg-[#20B8C5]/10'
                      : 'border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0B1120]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCourseId(c.id)}
                      className="text-left flex-1 min-w-0 cursor-pointer"
                    >
                      <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        {isBn && c.titleBn ? c.titleBn : c.title}
                      </p>
                      <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                        {c.category} · ৳{c.price.toLocaleString()} ·{' '}
                        {c.isPublished ? (isBn ? 'প্রকাশিত' : 'Published') : isBn ? 'ড্রাফট' : 'Draft'}
                        {c.isDemoSample ? ` · ${isBn ? 'ডেমো (Firestore)' : 'Demo (Firestore)'}` : ''}
                      </p>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditCourseForm(c)}
                        aria-label="Edit course"
                        className="p-1.5 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteCourse(c.id)}
                        aria-label="Delete course"
                        className="p-1.5 rounded text-rose-500 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right: Lessons for Selected Course */}
        <div className="lg:col-span-7 space-y-4">
          {!selectedCourse ? (
            <div className="rounded-xl border border-dashed border-slate-200 dark:border-white/15 p-6 text-center text-xs text-slate-500">
              {isBn
                ? 'লেসন পরিচালনা করতে একটি কোর্স নির্বাচন করুন।'
                : 'Select or create a course to add video lessons.'}
            </div>
          ) : (
            <>
              <form
                onSubmit={(e) => void handleSaveLesson(e)}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0B1120] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5 truncate">
                    <Video className="w-3.5 h-3.5 text-[#20B8C5] shrink-0" />
                    <span className="truncate">
                      {editingLessonId
                        ? isBn
                          ? 'লেসন সম্পাদনা'
                          : 'Edit Lesson'
                        : isBn
                        ? `নতুন লেসন যোগ করুন — ${selectedCourse.title}`
                        : `Add Lesson — ${selectedCourse.title}`}
                    </span>
                  </p>
                  {editingLessonId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingLessonId(null);
                        setLTitle('');
                        setLTitleBn('');
                        setLVideoUrl('');
                        setLOrder(String(lessons.length + 1));
                      }}
                      className="text-[11px] text-slate-500 hover:underline cursor-pointer shrink-0"
                    >
                      {isBn ? 'বাতিল' : 'Cancel'}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    type="text"
                    required
                    value={lTitle}
                    onChange={(e) => setLTitle(e.target.value)}
                    placeholder={isBn ? 'লেসনের নাম (English)' : 'Lesson title'}
                    className="sm:col-span-2 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                  <input
                    type="number"
                    min="0"
                    required
                    value={lOrder}
                    onChange={(e) => setLOrder(e.target.value)}
                    placeholder={isBn ? 'ক্রম (Order)' : 'Order'}
                    className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={lTitleBn}
                    onChange={(e) => setLTitleBn(e.target.value)}
                    placeholder={isBn ? 'বাংলা শিরোনাম (ঐচ্ছিক)' : 'Bangla title (optional)'}
                    className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                  <input
                    type="text"
                    value={lVideoUrl}
                    onChange={(e) => setLVideoUrl(e.target.value)}
                    placeholder={
                      isBn ? 'ভিডিও লিংক (YouTube / Drive / MP4)' : 'Video URL (YouTube / Drive / MP4)'
                    }
                    className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingLesson}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold cursor-pointer disabled:opacity-50"
                >
                  {savingLesson && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>
                    {editingLessonId
                      ? isBn
                        ? 'লেসন আপডেট করুন'
                        : 'Update Lesson'
                      : isBn
                      ? 'লেসন যোগ করুন'
                      : 'Add Lesson'}
                  </span>
                </button>
              </form>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {loadingLessons ? (
                  <p className="text-xs text-slate-500">{isBn ? 'লেসন লোড হচ্ছে...' : 'Loading lessons...'}</p>
                ) : lessons.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    {isBn ? 'এই কোর্সে এখনো কোনো লেসন নেই।' : 'No lessons in this course yet.'}
                  </p>
                ) : (
                  lessons.map((les) => (
                    <div
                      key={les.id}
                      className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B1120] px-3.5 py-2.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                          <span className="font-mono text-[#20B8C5] mr-1.5">#{les.order}</span>
                          {isBn && les.titleBn ? les.titleBn : les.title}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">
                          {les.videoUrl ? les.videoUrl : isBn ? 'ভিডিও লিংক দেওয়া হয়নি' : 'No video URL'}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleEditLesson(les)}
                          aria-label="Edit lesson"
                          className="p-1.5 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteLesson(les.id)}
                          aria-label="Delete lesson"
                          className="p-1.5 rounded text-rose-500 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
