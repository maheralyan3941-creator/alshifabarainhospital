import React, { useEffect, useMemo, useState } from 'react';
import { Bell, ExternalLink, Play, Radio, Tv, Video } from 'lucide-react';
import { DOCTORS } from '../data/doctorsData';
import { DoctorMediaItem, MediaPlatform } from '../types';
import { extractYouTubeVideoId, fetchPublishedMedia } from '../lib/mediaService';

const PLATFORM_LABELS: Record<MediaPlatform, string> = {
  youtube: 'YouTube',
  tiktok: 'TikTok',
  facebook: 'Facebook',
  instagram: 'Instagram',
  other: 'Link',
};

const PLATFORM_STYLES: Record<MediaPlatform, string> = {
  youtube: 'bg-red-600/20 text-red-400 border-red-500/40',
  tiktok: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40',
  facebook: 'bg-blue-600/20 text-blue-300 border-blue-500/40',
  instagram: 'bg-pink-600/20 text-pink-300 border-pink-500/40',
  other: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/40',
};

interface YouTubeThumbnailProps {
  videoId: string;
  title: string;
}

const YouTubeThumbnail: React.FC<YouTubeThumbnailProps> = ({ videoId, title }) => {
  const [useFallback, setUseFallback] = useState(false);

  return (
    <img
      src={
        useFallback
          ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
          : `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
      }
      alt={title}
      loading="lazy"
      onError={() => {
        if (!useFallback) setUseFallback(true);
      }}
      onLoad={(e) => {
        if (!useFallback && e.currentTarget.naturalWidth <= 120) {
          setUseFallback(true);
        }
      }}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
    />
  );
};

export const MediaSection: React.FC = () => {
  const [items, setItems] = useState<DoctorMediaItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<string>('all');

  useEffect(() => {
    let active = true;
    fetchPublishedMedia()
      .then((data) => {
        if (active) {
          setItems(data);
          setLoaded(true);
        }
      })
      .catch(() => {
        if (active) {
          setItems([]);
          setLoaded(true);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const doctorMap = useMemo(() => {
    const map = new Map<string, (typeof DOCTORS)[number]>();
    DOCTORS.forEach((doc) => map.set(doc.id, doc));
    return map;
  }, []);

  const youtubeChannelByDoctor = useMemo(() => {
    const map = new Map<string, string>();
    items.forEach((item) => {
      if (
        item.mediaType === 'channel' &&
        item.platform === 'youtube' &&
        !map.has(item.doctorId)
      ) {
        map.set(item.doctorId, item.url);
      }
    });
    return map;
  }, [items]);

  const doctorsWithMedia = useMemo(() => {
    const ids = new Set(items.map((item) => item.doctorId));
    return DOCTORS.filter((doc) => ids.has(doc.id));
  }, [items]);

  const filteredItems = useMemo(() => {
    if (selectedDoctor === 'all') return items;
    return items.filter((item) => item.doctorId === selectedDoctor);
  }, [items, selectedDoctor]);

  const channels = useMemo(
    () => filteredItems.filter((item) => item.mediaType === 'channel'),
    [filteredItems]
  );

  const videos = useMemo(
    () => filteredItems.filter((item) => item.mediaType === 'video'),
    [filteredItems]
  );

  if (!loaded || items.length === 0) {
    return null;
  }

  return (
    <section
      id="channels"
      className="bg-black text-white py-10 md:py-14 border-b border-neutral-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading — English only */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-1.5">
            Channels & <span className="text-yellow-400">Videos</span>
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto">
            Click any video or channel card to watch directly on YouTube and subscribe.
          </p>
        </div>

        {/* Doctor Filter Tabs */}
        {doctorsWithMedia.length > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            <button
              onClick={() => setSelectedDoctor('all')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                selectedDoctor === 'all'
                  ? 'bg-yellow-500 text-black border-yellow-400'
                  : 'bg-neutral-950 text-gray-300 border-neutral-800 hover:border-yellow-500/50 hover:text-yellow-400'
              }`}
            >
              All Doctors
            </button>
            {doctorsWithMedia.map((doc) => (
              <button
                key={doc.id}
                onClick={() => setSelectedDoctor(doc.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                  selectedDoctor === doc.id
                    ? 'bg-yellow-500 text-black border-yellow-400'
                    : 'bg-neutral-950 text-gray-300 border-neutral-800 hover:border-yellow-500/50 hover:text-yellow-400'
                }`}
              >
                {doc.name}
              </button>
            ))}
          </div>
        )}

        {/* Official Channels */}
        {channels.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Radio className="w-5 h-5 text-yellow-400" />
              <h3 className="text-lg sm:text-xl font-bold text-yellow-400">
                Official Channels
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {channels.map((channel) => {
                const doc = doctorMap.get(channel.doctorId);
                const isYT = channel.platform === 'youtube';
                return (
                  <a
                    key={channel.id}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group bg-neutral-950 border rounded-2xl p-5 flex flex-col justify-between transition-all hover:-translate-y-0.5 shadow-lg ${
                      isYT
                        ? 'border-neutral-800 hover:border-red-500/60'
                        : 'border-neutral-800 hover:border-yellow-500/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${PLATFORM_STYLES[channel.platform]}`}
                        >
                          <Tv className="w-3 h-3" />
                          {PLATFORM_LABELS[channel.platform]}
                        </span>
                        <span className="text-[11px] text-gray-400 font-semibold truncate">
                          {doc?.name ?? ''}
                        </span>
                      </div>

                      <h4 className="text-base font-extrabold text-white group-hover:text-yellow-400 transition-colors mb-1.5 break-words">
                        {channel.title}
                      </h4>

                      {channel.description && (
                        <p className="text-xs text-gray-300 leading-relaxed mb-3 break-words">
                          {channel.description}
                        </p>
                      )}
                    </div>

                    <div
                      className={`mt-2 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-extrabold transition-colors ${
                        isYT
                          ? 'bg-red-600 group-hover:bg-red-500 text-white'
                          : 'bg-neutral-900 group-hover:bg-yellow-500 group-hover:text-black text-yellow-400'
                      }`}
                    >
                      {isYT ? <Bell className="w-3.5 h-3.5" /> : <ExternalLink className="w-3.5 h-3.5" />}
                      <span>{isYT ? 'Open & Subscribe' : 'Visit Channel'}</span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {/* Videos */}
        {videos.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Video className="w-5 h-5 text-yellow-400" />
              <h3 className="text-lg sm:text-xl font-bold text-yellow-400">
                Doctor Videos
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {videos.map((video) => {
                const doc = doctorMap.get(video.doctorId);
                const ytId =
                  video.platform === 'youtube' ? extractYouTubeVideoId(video.url) : null;
                const isYT = video.platform === 'youtube';
                const doctorChannelUrl = isYT
                  ? youtubeChannelByDoctor.get(video.doctorId)
                  : undefined;

                return (
                  <div
                    key={video.id}
                    className={`bg-neutral-950 border rounded-2xl overflow-hidden flex flex-col justify-between shadow-xl transition-all hover:-translate-y-0.5 ${
                      isYT
                        ? 'border-neutral-800 hover:border-red-500/60'
                        : 'border-neutral-800 hover:border-yellow-500/50'
                    }`}
                  >
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block flex-1"
                    >
                      {ytId ? (
                        <div className="relative aspect-video bg-neutral-900 overflow-hidden">
                          <YouTubeThumbnail videoId={ytId} title={video.title} />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-center justify-center">
                            <span className="w-16 h-11 rounded-2xl bg-red-600/95 group-hover:bg-red-500 text-white flex items-center justify-center shadow-2xl transition-transform duration-200 group-hover:scale-110">
                              <Play className="w-6 h-6 fill-white ml-0.5" />
                            </span>
                          </div>
                          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-red-600 text-white shadow-md">
                            YouTube
                          </span>
                          <span className="absolute bottom-2.5 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-black/80 text-white">
                            Open on YouTube <ExternalLink className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      ) : (
                        <div className="aspect-video bg-gradient-to-br from-neutral-900 via-neutral-950 to-black flex flex-col items-center justify-center gap-2 border-b border-neutral-800">
                          <span className="w-14 h-14 rounded-full bg-yellow-500/15 border border-yellow-500/40 group-hover:bg-yellow-500 group-hover:text-black text-yellow-400 flex items-center justify-center transition-colors">
                            <Play className="w-6 h-6 ml-0.5" />
                          </span>
                          <span className="text-xs font-bold text-gray-300 group-hover:text-yellow-400 transition-colors">
                            Watch on {PLATFORM_LABELS[video.platform]}
                          </span>
                        </div>
                      )}

                      <div className="p-4 sm:p-5">
                        <div className="flex items-center gap-2.5 mb-3">
                          {doc?.image && (
                            <img
                              src={doc.image}
                              alt={doc.name}
                              className="w-8 h-8 rounded-full object-cover object-top border border-yellow-500/50 flex-shrink-0"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-yellow-400 truncate">
                              {doc?.name ?? ''}
                            </p>
                          </div>
                          {!ytId && (
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border flex-shrink-0 ${PLATFORM_STYLES[video.platform]}`}
                            >
                              {PLATFORM_LABELS[video.platform]}
                            </span>
                          )}
                        </div>

                        <h4 className="text-base font-extrabold text-white group-hover:text-yellow-400 transition-colors mb-1.5 break-words leading-snug">
                          {video.title}
                        </h4>

                        {video.description && (
                          <p className="text-xs text-gray-300 leading-relaxed break-words line-clamp-3">
                            {video.description}
                          </p>
                        )}
                      </div>
                    </a>

                    <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-neutral-800/80 flex flex-col gap-2">
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-2 w-full font-extrabold text-xs py-2.5 px-4 rounded-xl transition-colors ${
                          isYT
                            ? 'bg-red-600 hover:bg-red-500 text-white shadow-md shadow-red-900/30'
                            : 'bg-neutral-900 hover:bg-yellow-500 hover:text-black text-yellow-400'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{isYT ? 'Watch on YouTube' : 'Watch Video'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      {doctorChannelUrl && (
                        <a
                          href={doctorChannelUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 w-full bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-gray-200 hover:text-white font-bold text-[11px] py-2 px-3 rounded-xl transition-colors"
                        >
                          <Bell className="w-3 h-3 text-red-400" />
                          <span>Subscribe Channel</span>
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
