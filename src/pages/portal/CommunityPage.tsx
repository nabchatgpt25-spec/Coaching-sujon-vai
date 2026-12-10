import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COMMUNITY_POSTS, STUDY_ROOMS } from '../../data/demoData';

export function CommunityPage() {
  const { language, user, pushToast } = useApp();
  const [posts, setPosts] = useState(COMMUNITY_POSTS);
  const [likedPostIds, setLikedPostIds] = useState<string[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [joinedRoomId, setJoinedRoomId] = useState<string | null>(null);

  const trackBatchMap = {
    medical: 'MED-26-M1',
    engineering: 'ENG-26-A1',
    university: 'UNI-26-DU',
    hsc: 'HSC-26-SCI',
  } as const;

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;
    const track = user?.targetTrack ?? 'engineering';
    setPosts((prev) => [
      {
        id: `pst_${Date.now()}`,
        authorName: user?.name ?? 'Student',
        authorRole: user?.role === 'teacher' || user?.role === 'admin' ? 'Teacher' : 'Student',
        batchLabel: trackBatchMap[track],
        subjectEn: track === 'medical' ? 'Biology' : 'Physics',
        subjectBn: track === 'medical' ? 'জীববিজ্ঞান' : 'পদার্থবিজ্ঞান',
        title: newTitle.trim(),
        body: newBody.trim(),
        repliesCount: 0,
        helpfulCount: 1,
        createdAt: 'Just now',
        resolved: false,
      },
      ...prev,
    ]);
    setNewTitle('');
    setNewBody('');
    pushToast('Question posted to batch forum', 'success');
  };

  const toggleHelpful = (id: string) => {
    const alreadyLiked = likedPostIds.includes(id);
    setLikedPostIds((prev) => (alreadyLiked ? prev.filter((item) => item !== id) : [...prev, id]));
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, helpfulCount: Math.max(0, p.helpfulCount + (alreadyLiked ? -1 : 1)) } : p
      )
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Student Community & Virtual Study Rooms
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Moderated subject discussions, doubt clinics, and shared focus sessions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Ask & Discussion Feed */}
        <div className="lg:col-span-8 space-y-5">
          <form
            onSubmit={handleCreatePost}
            className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-5 space-y-3"
          >
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Ask an Academic Question</h2>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Summarize your concept doubt..."
              className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
            />
            <textarea
              rows={2}
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              placeholder="Include chapter reference or what step got confusing..."
              className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Post Question
              </button>
            </div>
          </form>

          <div className="space-y-4">
            {posts.map((post) => {
              const isLiked = likedPostIds.includes(post.id);
              return (
                <div
                  key={post.id}
                  className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      <strong className="text-slate-900 dark:text-white font-semibold">{post.authorName}</strong> ·{' '}
                      {post.authorRole} · {post.batchLabel}
                    </span>
                    <span>
                      {language === 'bn' ? post.subjectBn : post.subjectEn} · {post.createdAt}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">{post.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{post.body}</p>
                  <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => toggleHelpful(post.id)}
                        className={`inline-flex items-center gap-1.5 cursor-pointer tabular-nums ${
                          isLiked
                            ? 'text-[#176B9A] dark:text-[#20B8C5] font-semibold'
                            : 'hover:text-[#176B9A] dark:hover:text-[#20B8C5]'
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{post.helpfulCount} Helpful</span>
                      </button>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{post.repliesCount} Replies</span>
                      </span>
                    </div>
                  <span className={post.resolved ? 'text-emerald-600 dark:text-emerald-400 font-medium' : ''}>
                    {post.resolved ? 'Resolved' : 'Open Doubt'}
                  </span>
                </div>
              </div>
              );
            })}
          </div>
        </div>

        {/* Right: Virtual Study Rooms */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-5 space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-[#20B8C5]" />
              <span>Virtual Study Rooms</span>
            </h2>
            {STUDY_ROOMS.map((room) => {
              const joined = joinedRoomId === room.id;
              return (
                <div
                  key={room.id}
                  className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0B1120] p-4 space-y-2"
                >
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{room.name}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{room.goalSummary}</p>
                  <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums pt-1">
                    <span>{room.activeStudents + (joined ? 1 : 0)} studying</span>
                    <span className="font-mono">{room.focusMinutesRemaining}m left</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setJoinedRoomId(joined ? null : room.id);
                      pushToast(joined ? 'Left study room' : `Joined ${room.name}`, 'info');
                    }}
                    className={`w-full mt-2 rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      joined
                        ? 'bg-emerald-600 text-white'
                        : 'border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-white/5'
                    }`}
                  >
                    {joined ? 'In Focus Session' : 'Join Study Room'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
