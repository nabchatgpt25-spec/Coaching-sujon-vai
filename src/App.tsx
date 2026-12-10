import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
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

export default function App() {
  return (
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

          {/* Core Student Portal Routes */}
          <Route
            path="/dashboard"
            element={
              <PortalLayout breadcrumb="Overview">
                <StudentDashboardPage />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/my-courses"
            element={
              <PortalLayout breadcrumb="My Courses">
                <MyCoursesPage />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/exams"
            element={
              <PortalLayout breadcrumb="Examinations">
                <ExamsPage />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/results"
            element={
              <PortalLayout breadcrumb="My Results">
                <ResultsPage />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/planner"
            element={
              <PortalLayout breadcrumb="Study Planner">
                <PlannerPage />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/ai-tutor"
            element={
              <PortalLayout breadcrumb="AI Tutor">
                <AiTutorPage />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/community"
            element={
              <PortalLayout breadcrumb="Student Community">
                <CommunityPage />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/profile"
            element={
              <PortalLayout breadcrumb="My Profile">
                <ProfilePage />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/settings"
            element={
              <PortalLayout breadcrumb="Settings">
                <SettingsPage />
              </PortalLayout>
            }
          />

          {/* Sidebar Module Routes */}
          <Route
            path="/dashboard/live-classes"
            element={
              <PortalLayout breadcrumb="Live Classes">
                <PortalModulePage kind="live-classes" />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/question-bank"
            element={
              <PortalLayout breadcrumb="Question Bank">
                <PortalModulePage kind="question-bank" />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/mistakes"
            element={
              <PortalLayout breadcrumb="Mistake Notebook">
                <PortalModulePage kind="mistakes" />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/revision"
            element={
              <PortalLayout breadcrumb="Revision Center">
                <PortalModulePage kind="revision" />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/ai-assistant"
            element={
              <PortalLayout breadcrumb="AI Study Assistant">
                <PortalModulePage kind="ai-assistant" />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/knowledge-graph"
            element={
              <PortalLayout breadcrumb="Knowledge Graph">
                <PortalModulePage kind="knowledge-graph" />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/leaderboard"
            element={
              <PortalLayout breadcrumb="Leaderboard">
                <PortalModulePage kind="leaderboard" />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/study-rooms"
            element={
              <PortalLayout breadcrumb="Study Rooms">
                <PortalModulePage kind="study-rooms" />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/achievements"
            element={
              <PortalLayout breadcrumb="Achievements">
                <PortalModulePage kind="achievements" />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/notifications"
            element={
              <PortalLayout breadcrumb="Notifications">
                <PortalModulePage kind="notifications" />
              </PortalLayout>
            }
          />
          <Route
            path="/dashboard/support"
            element={
              <PortalLayout breadcrumb="Help & Support">
                <PortalModulePage kind="support" />
              </PortalLayout>
            }
          />

          {/* Role-Specific Workspaces */}
          <Route
            path="/teacher"
            element={
              <PortalLayout breadcrumb="Teacher Workspace">
                <TeacherWorkspacePage />
              </PortalLayout>
            }
          />
          <Route
            path="/admin"
            element={
              <PortalLayout breadcrumb="Super Admin Center">
                <AdminCenterPage />
              </PortalLayout>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastViewport />
      </BrowserRouter>
    </AppProvider>
  );
}
