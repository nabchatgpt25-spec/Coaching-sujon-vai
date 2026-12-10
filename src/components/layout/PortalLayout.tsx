import React, { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  CalendarClock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Compass,
  FileQuestion,
  GraduationCap,
  HelpCircle,
  Home,
  Languages,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Network,
  NotebookPen,
  Plus,
  RefreshCw,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Trophy,
  User,
  Users,
  Video,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { INSTRUCTORS } from '../../data/demoData';
import {
  Avatar,
  AvatarGroup,
  Breadcrumb,
  Drawer,
  Dropdown,
  IconButton,
  Modal,
  NotificationItem,
  SearchInput,
  Tooltip,
} from '../ui';

interface NavLinkItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  end?: boolean;
}

interface NavGroup {
  id: string;
  title: string;
  items: NavLinkItem[];
}

export function PortalLayout({
  children,
  breadcrumb,
}: {
  children: React.ReactNode;
  breadcrumb: string;
}) {
  const { theme, toggleTheme, language, toggleLanguage, copy, role, user, courses, logout, pushToast } = useApp();
  const navigate = useNavigate();

  const displayName = user?.name || 'EDUVERSE User';
  const displayEmail = user?.email || '';
  const roleLabel =
    role === 'admin'
      ? language === 'bn'
        ? 'অ্যাডমিন'
        : 'Admin'
      : role === 'teacher'
      ? language === 'bn'
        ? 'শিক্ষক'
        : 'Teacher'
      : language === 'bn'
      ? 'শিক্ষার্থী'
      : 'Student';

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    navigate('/login');
  };

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    MAIN: true,
    LEARNING: true,
    INTELLIGENCE: true,
    COMMUNITY: true,
    ACCOUNT: true,
  });

  const [notifications, setNotifications] = useState([
    {
      id: 'n1',
      title: 'Weekly Engineering Test 06 is Live',
      detail: 'Rotational Dynamics & Definite Integration closes Dec 10 at 11:59 PM.',
      timeLabel: '25m ago',
      unread: true,
      to: '/dashboard/exams',
    },
    {
      id: 'n2',
      title: 'Updated Formula Sheet Uploaded',
      detail: 'Dr. Rafiqul Islam added 18 new annotated diagrams to Chapter 04.',
      timeLabel: '2h ago',
      unread: true,
      to: '/dashboard/my-courses',
    },
    {
      id: 'n3',
      title: 'Spaced Repetition Reminder',
      detail: '2 Physics & Chemistry mistake cards are ready for 15-minute revision.',
      timeLabel: 'Yesterday',
      unread: false,
      to: '/dashboard/mistakes',
    },
  ]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const studentGroups: NavGroup[] = [
    {
      id: 'MAIN',
      title: 'MAIN',
      items: [
        { to: '/dashboard', label: copy.dashboardOverview, icon: LayoutDashboard, end: true },
        { to: '/dashboard/my-courses', label: copy.myCourses, icon: BookOpen },
        { to: '/courses', label: 'Explore Courses', icon: Compass },
        { to: '/dashboard/live-classes', label: 'Live Classes', icon: Video },
      ],
    },
    {
      id: 'LEARNING',
      title: 'LEARNING',
      items: [
        { to: '/dashboard/planner', label: copy.planner, icon: CalendarClock },
        { to: '/dashboard/exams', label: copy.exams, icon: ClipboardCheck },
        { to: '/dashboard/results', label: copy.results, icon: BarChart3 },
        { to: '/dashboard/question-bank', label: 'Question Bank', icon: FileQuestion },
        { to: '/dashboard/mistakes', label: 'Mistake Notebook', icon: NotebookPen },
        { to: '/dashboard/revision', label: 'Revision Center', icon: RefreshCw },
      ],
    },
    {
      id: 'INTELLIGENCE',
      title: 'INTELLIGENCE',
      items: [
        { to: '/dashboard/ai-tutor', label: copy.aiTutor, icon: Sparkles },
        { to: '/dashboard/ai-assistant', label: 'AI Study Assistant', icon: GraduationCap },
        { to: '/dashboard/knowledge-graph', label: 'Knowledge Graph', icon: Network },
      ],
    },
    {
      id: 'COMMUNITY',
      title: 'COMMUNITY',
      items: [
        { to: '/dashboard/community', label: copy.community, icon: MessageSquare },
        { to: '/dashboard/leaderboard', label: 'Leaderboard', icon: Trophy },
        { to: '/dashboard/study-rooms', label: 'Study Rooms', icon: Users },
      ],
    },
    {
      id: 'ACCOUNT',
      title: 'ACCOUNT',
      items: [
        { to: '/dashboard/profile', label: 'My Profile', icon: User },
        { to: '/dashboard/achievements', label: 'Achievements', icon: Award },
        { to: '/dashboard/notifications', label: 'Notifications', icon: Bell },
        { to: '/dashboard/settings', label: 'Settings', icon: Settings },
        { to: '/dashboard/support', label: 'Help & Support', icon: LifeBuoy },
      ],
    },
  ];

  const teacherGroups: NavGroup[] = [
    {
      id: 'TEACHER',
      title: 'FACULTY',
      items: [
        { to: '/teacher', label: copy.teacherHub, icon: GraduationCap, end: true },
        { to: '/dashboard/my-courses', label: 'Course Content', icon: BookOpen },
        { to: '/dashboard/question-bank', label: 'Question Bank', icon: FileQuestion },
        { to: '/dashboard/community', label: 'Student Doubts', icon: MessageSquare },
      ],
    },
  ];

  const adminGroups: NavGroup[] = [
    {
      id: 'ADMIN',
      title: 'OPERATIONS',
      items: [
        { to: '/teacher', label: copy.teacherHub, icon: GraduationCap, end: true },
        { to: '/admin', label: copy.adminCenter, icon: ShieldCheck },
        { to: '/courses', label: 'Public Catalog', icon: Compass },
        { to: '/dashboard/settings', label: 'Platform Settings', icon: Settings },
      ],
    },
  ];

  const activeGroups = role === 'teacher' ? teacherGroups : role === 'admin' ? adminGroups : studentGroups;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const navItems = activeGroups.flatMap((g) => g.items);
    const matchedNav = navItems
      .filter((item) => !q || item.label.toLowerCase().includes(q))
      .slice(0, 5)
      .map((item) => ({ kind: 'Page', title: item.label, subtitle: item.to, to: item.to }));
    const matchedCourses = courses.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        (c.titleBn?.toLowerCase().includes(q) ?? false) ||
        c.category.toLowerCase().includes(q)
    )
      .slice(0, 4)
      .map((c) => ({
        kind: 'Course',
        title: language === 'bn' && c.titleBn ? c.titleBn : c.title,
        subtitle: `${c.category} · ${c.price === 0 ? 'Free' : `৳${c.price.toLocaleString()}`}`,
        to: `/courses/${c.id}`,
      }));
    return [...matchedCourses, ...matchedNav];
  }, [searchQuery, activeGroups, courses, language]);

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const SidebarBody = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className="flex flex-col h-full">
      <div className="h-14 lg:h-16 px-4 flex items-center justify-between border-b border-slate-200 dark:border-white/10 shrink-0">
        {(!collapsed || isMobile) && (
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex flex-col leading-none focus-visible:outline-none"
          >
            <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white font-display">
              EDUVERSE
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
              Your Future. Your Campus.
            </span>
          </Link>
        )}
        {!isMobile && (
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Grouped Navigation */}
      <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4">
        {activeGroups.map((group) => {
          const isOpen = openGroups[group.id] ?? true;
          return (
            <div key={group.id} className="space-y-1">
              {(!collapsed || isMobile) && (
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  className="w-full px-2.5 py-1 flex items-center justify-between text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 cursor-pointer"
                >
                  <span>{group.title}</span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-150 ${isOpen ? '' : '-rotate-90'}`}
                  />
                </button>
              )}

              {(isOpen || (collapsed && !isMobile)) && (
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const linkEl = (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                            collapsed && !isMobile ? 'justify-center' : ''
                          } ${
                            isActive
                              ? 'bg-[#176B9A]/15 text-[#176B9A] dark:bg-[#20B8C5]/15 dark:text-[#20B8C5]'
                              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
                          }`
                        }
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
                      </NavLink>
                    );

                    return collapsed && !isMobile ? (
                      <Tooltip key={item.to} content={item.label}>
                        {linkEl}
                      </Tooltip>
                    ) : (
                      linkEl
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Quick Action Card (mirrors Picture 1 sidebar card cleanly) */}
        {(!collapsed || isMobile) && role === 'student' && (
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-[#F5F7FB] dark:bg-[#101827] p-3.5 text-center space-y-2.5">
            <div className="flex justify-center">
              <AvatarGroup
                items={INSTRUCTORS.slice(0, 3).map((i) => ({ name: i.name, src: i.avatarUrl }))}
              />
            </div>
            <p className="text-xs font-semibold text-slate-900 dark:text-white">
              Quick Study Session
            </p>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigate('/dashboard/planner');
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#101827] dark:bg-[#176B9A] text-white py-2 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Study Goal</span>
            </button>
          </div>
        )}
      </div>

      {/* Footer Quick Link & Logout */}
      <div className="p-2.5 border-t border-slate-200 dark:border-white/10 shrink-0 space-y-1">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className={`flex items-center gap-3 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white ${
            collapsed && !isMobile ? 'justify-center' : ''
          }`}
        >
          <Home className="w-4 h-4 shrink-0" />
          {(!collapsed || isMobile) && <span>{language === 'bn' ? 'মূল ওয়েবসাইট' : 'Public Website'}</span>}
        </Link>
        <button
          type="button"
          onClick={() => void handleLogout()}
          className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 cursor-pointer ${
            collapsed && !isMobile ? 'justify-center' : ''
          }`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {(!collapsed || isMobile) && <span>{language === 'bn' ? 'লগআউট' : 'Logout'}</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F5F7FB] text-slate-900 dark:bg-[#101827] dark:text-slate-100">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 border-r border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] transition-[width] duration-200 sticky top-0 h-screen ${
          collapsed ? 'w-[76px]' : 'w-[260px]'
        }`}
      >
        <SidebarBody />
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] bg-white dark:bg-[#172235] border-r border-slate-200 dark:border-white/10 h-full z-10">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close sidebar"
              className="absolute top-3.5 right-3 w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarBody isMobile />
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-14 lg:h-16 border-b border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#172235]/85 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 cursor-pointer shrink-0"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <Breadcrumb
                items={[
                  { label: 'EDUVERSE', to: role === 'teacher' || role === 'admin' ? '/teacher' : '/dashboard' },
                  { label: breadcrumb },
                ]}
              />
              <p className="hidden xl:block text-[11px] text-[#176B9A] dark:text-[#20B8C5] truncate">
                {roleLabel} · {displayName}
              </p>
            </div>
          </div>

          {/* Center Search Bar (Desktop) */}
          <div className="hidden md:block flex-1 max-w-sm">
            <SearchInput
              readOnly
              shortcutLabel="⌘K"
              placeholder="Search here..."
              onContainerClick={() => setSearchOpen(true)}
              onFocus={() => setSearchOpen(true)}
              className="cursor-pointer"
            />
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <IconButton label="Search" className="md:hidden" onClick={() => setSearchOpen(true)}>
              <Compass className="w-4 h-4" />
            </IconButton>

            <IconButton label="Notifications" className="relative" onClick={() => setNotifOpen(true)}>
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#20B8C5] text-[#101827] text-[10px] font-mono font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </IconButton>

            <IconButton label="Help & Support" className="hidden sm:inline-flex" onClick={() => navigate('/dashboard/support')}>
              <HelpCircle className="w-4 h-4" />
            </IconButton>

            <IconButton label="Toggle language" onClick={toggleLanguage} className="hidden sm:inline-flex">
              <Languages className="w-4 h-4" />
            </IconButton>

            <IconButton label="Toggle theme" onClick={toggleTheme}>
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </IconButton>

            {/* User Avatar & Profile Dropdown */}
            <Dropdown
              trigger={
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#101827] pl-1.5 pr-2.5 py-1 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <Avatar name={displayName} src={user?.avatarUrl} size="sm" />
                  <span className="hidden xl:inline text-xs font-medium text-slate-800 dark:text-slate-200 max-w-[110px] truncate">
                    {displayName.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>
              }
            >
              {(close) => (
                <div className="text-xs">
                  <div className="px-3.5 py-2.5 border-b border-slate-200 dark:border-white/10">
                    <p className="font-semibold text-slate-900 dark:text-white truncate">{displayName}</p>
                    <p className="text-slate-500 truncate">{displayEmail}</p>
                    <span className="mt-1 inline-block rounded bg-[#20B8C5]/15 text-[#176B9A] dark:text-[#20B8C5] px-2 py-0.5 text-[10px] font-semibold">
                      {roleLabel}
                    </span>
                  </div>

                  <div className="py-1">
                    <button
                      type="button"
                      onClick={() => {
                        navigate('/dashboard/profile');
                        close();
                      }}
                      className="w-full text-left px-3.5 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
                    >
                      {language === 'bn' ? 'আমার প্রোফাইল' : 'My Profile'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigate('/dashboard/settings');
                        close();
                      }}
                      className="w-full text-left px-3.5 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
                    >
                      {language === 'bn' ? 'সেটিংস ও ভাষা' : 'Settings & Language'} ({language.toUpperCase()})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigate('/');
                        close();
                      }}
                      className="w-full text-left px-3.5 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
                    >
                      {language === 'bn' ? 'মূল ওয়েবসাইট' : 'Public Website'}
                    </button>
                    <div className="my-1 border-t border-slate-200 dark:border-white/10" />
                    <button
                      type="button"
                      onClick={() => {
                        close();
                        void handleLogout();
                      }}
                      className="w-full text-left px-3.5 py-2 text-rose-600 dark:text-rose-400 font-semibold hover:bg-rose-500/10 cursor-pointer flex items-center gap-2"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{language === 'bn' ? 'লগআউট' : 'Logout'}</span>
                    </button>
                  </div>
                </div>
              )}
            </Dropdown>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto overflow-x-hidden">
          {children}
        </main>
      </div>

      {/* Floating Dark Capsule Mobile Bottom Navigation Dock (Picture 3 style) */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-2.5 inset-x-4 z-30 h-13 rounded-full border border-white/15 bg-[#1E293B]/95 backdrop-blur-md shadow-xl px-2 flex items-center justify-around"
      >
        {[
          { to: '/dashboard', label: 'Home', icon: Home, end: true },
          { to: '/dashboard/my-courses', label: 'Courses', icon: BookOpen },
          { to: '/dashboard/exams', label: 'Exams', icon: ClipboardCheck },
          { to: '/dashboard/ai-tutor', label: 'Tutor', icon: Sparkles },
          { to: '/dashboard/profile', label: 'Profile', icon: User },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `inline-flex items-center justify-center gap-1.5 rounded-full transition-all text-xs font-semibold ${
                  isActive
                    ? 'bg-[#F97316] text-white px-3.5 py-2'
                    : 'text-slate-300 hover:text-white p-2'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className="w-4 h-4 shrink-0" />
                  {isActive && <span>{item.label}</span>}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Global Search Command Modal */}
      <Modal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Search EDUVERSE"
        description="Find courses, syllabus destinations, or workspace tools."
      >
        <div className="space-y-4">
          <SearchInput
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type course name, track, or workspace page..."
          />
          <div className="divide-y divide-slate-100 dark:divide-white/10 max-h-72 overflow-y-auto">
            {searchResults.map((res) => (
              <button
                key={`${res.kind}-${res.title}`}
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                  navigate(res.to);
                }}
                className="w-full text-left py-2.5 px-2 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-white/5 rounded-lg cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{res.title}</p>
                  <p className="text-xs text-slate-500 truncate">{res.subtitle}</p>
                </div>
                <span className="text-[11px] font-mono text-[#176B9A] dark:text-[#20B8C5] shrink-0">
                  {res.kind}
                </span>
              </button>
            ))}
          </div>
        </div>
      </Modal>

      {/* Notifications Drawer */}
      <Drawer open={notifOpen} onClose={() => setNotifOpen(false)} title="Notification Center">
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">{unreadCount} unread updates</span>
            <button
              type="button"
              onClick={() => {
                setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
                pushToast('All notifications marked read', 'info');
              }}
              className="font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline cursor-pointer"
            >
              Mark all read
            </button>
          </div>
          <div className="space-y-2.5">
            {notifications.map((n) => (
              <NotificationItem
                key={n.id}
                title={n.title}
                detail={n.detail}
                timeLabel={n.timeLabel}
                unread={n.unread}
                onClick={() => {
                  setNotifications((prev) =>
                    prev.map((item) => (item.id === n.id ? { ...item, unread: false } : item))
                  );
                  setNotifOpen(false);
                  navigate(n.to);
                }}
              />
            ))}
          </div>
        </div>
      </Drawer>
    </div>
  );
}
