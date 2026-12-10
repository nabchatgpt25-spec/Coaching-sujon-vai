import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ToastViewport } from './components/ui';
import { PublicLayout } from './components/layout/PublicLayout';
import { PortalLayout } from './components/layout/PortalLayout';
import { HomePage } from './pages/public/HomePage';
import { CoursesPage } from './pages/public/CoursesPage';
import { CourseDetailPage } from './pages/public/CourseDetailPage';
import { TeachersPage } from './pages/public/TeachersPage';
import { TeacherDetailPage } from './pages/public/TeacherDetailPage';
import { ResultsShowcasePage } from './pages/public/ResultsShowcasePage';
import { ResourcesPage } from './pages/public/ResourcesPage';
import { AboutPage } from './pages/public/AboutPage';
import { ContactPage } from './pages/public/ContactPage';
import { FaqPage } from './pages/public/FaqPage';
import { LoginPage, RegisterPage } from './pages/public/AuthPages';
import { StudentDashboardPage } from './pages/portal/StudentDashboardPage';
import { MyCoursesPage } from './pages/portal/MyCoursesPage';
import { ExamsPage } from './pages/portal/ExamsPage';
import { ResultsPage } from './pages/portal/ResultsPage';
import { PlannerPage } from './pages/portal/PlannerPage';
import { AiTutorPage } from './pages/portal/AiTutorPage';
import { CommunityPage } from './pages/portal/CommunityPage';
import { TeacherWorkspacePage } from './pages/portal/TeacherWorkspacePage';
import { AdminCenterPage } from './pages/portal/AdminCenterPage';
import { ProfilePage } from './pages/portal/ProfilePage';
import { SettingsPage } from './pages/portal/SettingsPage';
import { PortalModulePage } from './pages/portal/PortalModulePage';
import { UserRole } from './types/eduverse';

function ProtectedRoute({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}) {
  const { authReady, user, language } = useApp();

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F7FB] dark:bg-[#0B1324] text-slate-700 dark:text-slate-200 px-4">
        <div className="text-center space-y-2">
          <div className="w-8 h-8 rounded-full border-2 border-[#20B8C5] border-t-transparent animate-spin mx-auto" />
          <p className="text-xs font-medium">
            {language === 'bn' ? 'অ্যাকাউন্ট যাচাই করা হচ্ছে...' : 'Checking authentication...'}
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const fallback = user.role === 'teacher' || user.role === 'admin' ? '/teacher' : '/dashboard';
    return <Navigate to={fallback} replace />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route
              path="/"
              element={
                <PublicLayout>
                  <HomePage />
                </PublicLayout>
              }
            />
            <Route
              path="/courses"
              element={
                <PublicLayout>
                  <CoursesPage />
                </PublicLayout>
              }
            />
            <Route
              path="/courses/:courseId"
              element={
                <PublicLayout>
                  <CourseDetailPage />
                </PublicLayout>
              }
            />
            <Route
              path="/teachers"
              element={
                <PublicLayout>
                  <TeachersPage />
                </PublicLayout>
              }
            />
            <Route
              path="/teachers/:teacherId"
              element={
                <PublicLayout>
                  <TeacherDetailPage />
                </PublicLayout>
              }
            />
            <Route
              path="/results"
              element={
                <PublicLayout>
                  <ResultsShowcasePage />
                </PublicLayout>
              }
            />
            <Route
              path="/resources"
              element={
                <PublicLayout>
                  <ResourcesPage />
                </PublicLayout>
              }
            />
            <Route
              path="/about"
              element={
                <PublicLayout>
                  <AboutPage />
                </PublicLayout>
              }
            />
            <Route
              path="/contact"
              element={
                <PublicLayout>
                  <ContactPage />
                </PublicLayout>
              }
            />
            <Route
              path="/faq"
              element={
                <PublicLayout>
                  <FaqPage />
                </PublicLayout>
              }
            />
            <Route
              path="/login"
              element={
                <PublicLayout>
                  <LoginPage />
                </PublicLayout>
              }
            />
            <Route
              path="/register"
              element={
                <PublicLayout>
                  <RegisterPage />
                </PublicLayout>
              }
            />

            {/* Protected Student Portal Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Overview">
                    <StudentDashboardPage />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/my-courses"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="My Courses">
                    <MyCoursesPage />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/exams"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Examinations">
                    <ExamsPage />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/results"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="My Results">
                    <ResultsPage />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/planner"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Study Planner">
                    <PlannerPage />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/ai-tutor"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="AI Tutor">
                    <AiTutorPage />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/community"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Student Community">
                    <CommunityPage />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/profile"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="My Profile">
                    <ProfilePage />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/settings"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Settings">
                    <SettingsPage />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />

            {/* Protected Sidebar Module Routes */}
            <Route
              path="/dashboard/live-classes"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Live Classes">
                    <PortalModulePage kind="live-classes" />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/question-bank"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Question Bank">
                    <PortalModulePage kind="question-bank" />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/mistakes"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Mistake Notebook">
                    <PortalModulePage kind="mistakes" />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/revision"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Revision Center">
                    <PortalModulePage kind="revision" />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/ai-assistant"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="AI Study Assistant">
                    <PortalModulePage kind="ai-assistant" />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/knowledge-graph"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Knowledge Graph">
                    <PortalModulePage kind="knowledge-graph" />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/leaderboard"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Leaderboard">
                    <PortalModulePage kind="leaderboard" />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/study-rooms"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Study Rooms">
                    <PortalModulePage kind="study-rooms" />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/achievements"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Achievements">
                    <PortalModulePage kind="achievements" />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/notifications"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Notifications">
                    <PortalModulePage kind="notifications" />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/support"
              element={
                <ProtectedRoute>
                  <PortalLayout breadcrumb="Help & Support">
                    <PortalModulePage kind="support" />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />

            {/* Protected Role-Specific Dashboards */}
            <Route
              path="/teacher"
              element={
                <ProtectedRoute allowedRoles={['teacher', 'admin']}>
                  <PortalLayout breadcrumb="Teacher Dashboard">
                    <TeacherWorkspacePage />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <PortalLayout breadcrumb="Admin Role Center">
                    <AdminCenterPage />
                  </PortalLayout>
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <ToastViewport />
        </BrowserRouter>
      </AppProvider>
    </ErrorBoundary>
  );
}
