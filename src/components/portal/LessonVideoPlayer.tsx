import React from 'react';
import { Navigate } from 'react-router-dom';
import { ExternalLink, PlayCircle, VideoOff } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LanguageCode } from '../../types/eduverse';

function toEmbedUrl(rawUrl: string): { kind: 'iframe' | 'video' | 'link' | 'empty'; src: string } {
  const url = rawUrl.trim();
  if (!url) return { kind: 'empty', src: '' };

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();

    // Direct video files
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
      return { kind: 'video', src: url };
    }

    // YouTube
    if (host.includes('youtube.com') || host === 'youtu.be') {
      let videoId = '';
      if (host === 'youtu.be') {
        videoId = parsed.pathname.slice(1).split('/')[0] ?? '';
      } else if (parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.split('/')[2] ?? '';
      } else if (parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.split('/')[2] ?? '';
      } else {
        videoId = parsed.searchParams.get('v') ?? '';
      }
      if (videoId) {
        return { kind: 'iframe', src: `https://www.youtube.com/embed/${videoId}` };
      }
    }

    // Vimeo
    if (host.includes('vimeo.com')) {
      const id = parsed.pathname.split('/').filter(Boolean).pop() ?? '';
      if (/^\d+$/.test(id)) {
        return { kind: 'iframe', src: `https://player.vimeo.com/video/${id}` };
      }
    }

    // Google Drive preview
    if (host.includes('drive.google.com')) {
      const match = parsed.pathname.match(/\/file\/d\/([^/]+)/);
      if (match?.[1]) {
        return { kind: 'iframe', src: `https://drive.google.com/file/d/${match[1]}/preview` };
      }
    }

    return { kind: 'link', src: url };
  } catch {
    return { kind: 'empty', src: '' };
  }
}

export function LessonVideoPlayer({
  title,
  videoUrl,
  language,
}: {
  title: string;
  videoUrl: string;
  language: LanguageCode;
}) {
  const { authReady, user } = useApp();
  const isBn = language === 'bn';

  if (authReady && !user) {
    return <Navigate to="/login" replace />;
  }

  if (!authReady) {
    return (
      <div className="aspect-video w-full bg-[#0B1120] flex items-center justify-center text-xs text-slate-400">
        {isBn ? 'অ্যাক্সেস যাচাই হচ্ছে...' : 'Checking access...'}
      </div>
    );
  }

  const resolved = toEmbedUrl(videoUrl);

  if (resolved.kind === 'iframe') {
    return (
      <div className="aspect-video w-full bg-[#0B1120] overflow-hidden">
        <iframe
          src={resolved.src}
          title={title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (resolved.kind === 'video') {
    return (
      <div className="aspect-video w-full bg-[#0B1120] overflow-hidden">
        <video controls className="w-full h-full" src={resolved.src}>
          {isBn ? 'আপনার ব্রাউজার ভিডিও প্লেব্যাক সমর্থন করে না।' : 'Your browser does not support video playback.'}
        </video>
      </div>
    );
  }

  if (resolved.kind === 'link') {
    return (
      <div className="aspect-video w-full bg-gradient-to-br from-[#0B1120] via-[#101827] to-[#162032] flex flex-col items-center justify-center p-6 text-center text-white">
        <PlayCircle className="w-12 h-12 text-[#20B8C5] mb-3" />
        <p className="text-sm sm:text-base font-semibold max-w-md">{title}</p>
        <p className="mt-1 text-xs text-slate-300 max-w-md">
          {isBn
            ? 'এই লেসনের ভিডিওটি একটি বাহ্যিক লিংকে সংযুক্ত রয়েছে।'
            : 'This lesson video is hosted on an external link.'}
        </p>
        <a
          href={resolved.src}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#20B8C5] hover:bg-[#1aa3af] text-[#0B1120] px-4 py-2 text-xs font-semibold"
        >
          <span>{isBn ? 'ভিডিও খুলুন' : 'Open Lesson Video'}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full bg-gradient-to-br from-[#0B1120] via-[#101827] to-[#162032] flex flex-col items-center justify-center p-6 text-center text-white">
      <VideoOff className="w-10 h-10 text-slate-400 mb-3" />
      <p className="text-sm sm:text-base font-semibold max-w-md">{title}</p>
      <p className="mt-1 text-xs text-slate-400 max-w-md">
        {isBn
          ? 'এই লেসনের ভিডিও লিংক এখনো যুক্ত করা হয়নি। শিক্ষক বা অ্যাডমিন কোর্স ম্যানেজার থেকে লিংক যোগ করতে পারবেন।'
          : 'No video URL has been added to this lesson yet. An admin or teacher can add the video URL in the Course Manager.'}
      </p>
    </div>
  );
}
