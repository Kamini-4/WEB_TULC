import React, { useState } from 'react';
import { Play, ExternalLink, ShieldCheck } from 'lucide-react';

interface VideoPlayerProps {
  videoId?: string;
  videoUrl?: string;
  posterImage?: string;
  aspectRatio?: 'video' | 'portrait';
  title?: string;
  className?: string;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ 
  videoId,
  videoUrl,
  posterImage,
  aspectRatio = 'video', 
  title = 'Executive Video Briefing',
  className = ''
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Extract Drive ID if present
  const getDriveId = (url: string) => {
    const match = url.match(/(?:id=|\/d\/|file\/d\/)([\w-]{25,})/);
    return match ? match[1] : null;
  };

  const safeVideoUrl = (() => {
    if (!videoUrl) return null;
    const trimmed = videoUrl.trim();
    if (trimmed.startsWith('/')) return trimmed;
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === 'https:' ? parsed.toString() : null;
    } catch {
      return null;
    }
  })();

  const driveId = safeVideoUrl ? getDriveId(safeVideoUrl) : null;
  const aspectClass = aspectRatio === 'portrait' ? 'aspect-[9/16] min-h-[380px] sm:min-h-0' : 'aspect-video';

  const renderActiveVideo = () => {
    // Handle Google Drive embed specifically
    if (driveId) {
      return (
        <div className="absolute inset-0 w-full h-full overflow-hidden bg-black">
          <iframe
            src={`https://drive.google.com/file/d/${driveId}/preview?autoplay=1`}
            width="100%"
            height="100%"
            allow="autoplay; encrypted-media"
            className="absolute w-full h-[calc(100%+80px)] -top-[40px] left-0 contrast-[1.02] brightness-[1.02]"
            style={{ border: 'none' }}
            title={title}
          ></iframe>
        </div>
      );
    }

    // Handle YouTube
    if (videoId && /^[\w-]{6,20}$/.test(videoId)) {
      return (
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&modestbranding=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        ></iframe>
      );
    }

    // Fallback direct raw video URL
    if (safeVideoUrl) {
      return (
        <video
          src={safeVideoUrl}
          controls
          autoPlay
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      );
    }

    return null;
  };

  return (
    <div className={`relative w-full ${aspectClass} bg-[#141416] rounded-md shadow-xl overflow-hidden ${className}`}>
      {isPlaying ? (
        <div className="absolute inset-0 z-10">
          {renderActiveVideo()}
        </div>
      ) : (
        /* Poster / Standby State — Zero iframe lag upfront for instant page load */
        <div 
          onClick={() => setIsPlaying(true)}
          className="absolute inset-0 z-20 flex flex-col justify-between p-5 sm:p-6 cursor-pointer bg-gradient-to-t from-black/90 via-[#141416]/95 to-black/90 border border-[#3e4350] hover:border-[#d4af37] group transition-all duration-300"
        >
          {/* Optional Founder Portrait Poster Background (Cropped above tiny bottom caret) */}
          {posterImage && (
            <>
              <img
                src={posterImage}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover object-[50%_18%] scale-[1.04] group-hover:scale-[1.08] transition-transform duration-500"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080d18]/95 via-[#0b1322]/45 to-[#080d18]/75 pointer-events-none" />
            </>
          )}

          {/* Subtle gold ambient glow */}
          <div className="absolute inset-0 bg-radial-gradient from-[#d4af37]/10 to-transparent opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none" />

          {/* Top Badge */}
          <div className="relative z-10 flex items-center justify-between w-full text-xs font-mono">
            <span className="text-[10px] uppercase font-bold text-[#d4af37] bg-[#1c1e24]/90 px-2.5 py-1 rounded-xs border border-[#d4af37]/50 flex items-center gap-1.5 backdrop-blur-xs">
              <ShieldCheck className="w-3 h-3 text-[#d4af37]" />
              <span>Executive Briefing Broadcast</span>
            </span>
            <span className="text-[10px] text-stone-200 font-semibold hidden sm:inline">
              Suchita Sancheti
            </span>
          </div>

          {/* Center Play Circle with Animated Halo Motion Graphic */}
          <div className="relative z-10 flex flex-col items-center justify-center self-center my-auto transition-transform duration-300 group-hover:scale-105">
            <div className="relative flex items-center justify-center">
              <span
                aria-hidden="true"
                className="play-halo-ring absolute inset-0 rounded-full border-2 border-[#ebd071]"
              />
              <div className="relative w-16 h-16 sm:w-[70px] sm:h-[70px] bg-gradient-to-br from-[#e8c658] to-[#b88f2d] text-[#0c0f17] rounded-full flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.65)] group-hover:brightness-105 transition-all">
                <Play className="w-7 h-7 fill-current translate-x-0.5" />
              </div>
            </div>
            <span className="text-[#f5df8c] bg-[#080d18]/80 px-3 py-1 rounded-full border border-[#d4af37]/45 text-[11px] sm:text-xs font-mono font-bold uppercase mt-3.5 tracking-wider group-hover:text-white transition-colors backdrop-blur-xs">
              Click to Play Briefing
            </span>
          </div>

          {/* Bottom Title Info */}
          <div className="relative z-10 w-full text-left">
            <h4 className="text-white text-sm sm:text-base font-bold font-serif mb-1 group-hover:text-[#d4af37] transition-colors">
              {title}
            </h4>
            <p className="text-stone-400 text-[11px] font-mono">
              The Unbounded Leadership Co. · Scale Beyond Founder Dependency · Fractional COO
            </p>
          </div>
        </div>
      )}

      {/* Direct Bypass Link (e.g. for restricted iframes) */}
      {videoUrl && (
        <a
          href={videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="absolute top-2.5 right-2.5 z-30 flex items-center gap-1 px-2.5 py-1 bg-black/80 hover:bg-[#d4af37] hover:text-[#141416] border border-stone-700 text-stone-200 text-[10px] font-mono uppercase transition-all rounded-xs"
          title="Open video directly in new tab"
        >
          <span>Open Direct</span>
          <ExternalLink className="w-2.5 h-2.5" />
        </a>
      )}
    </div>
  );
};

export default VideoPlayer;
