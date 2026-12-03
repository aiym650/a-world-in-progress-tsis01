import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertCircle,
  ExternalLink,
  Loader2,
  Music,
  Pause,
  Play,
} from 'lucide-react';
import {
  BeyondBasicsMusicPlayerCopy,
  BeyondBasicsTrackItem,
} from '../../types/portfolio';

interface MusicTrackSource {
  itunesId: number;
  coverSrc: string;
  previewUrl: string | null;
  officialUrl: string | null;
  defaultDurationSeconds: number;
}

const INITIAL_TRACK_SOURCES: Record<string, MusicTrackSource> = {
  '01': {
    itunesId: 1440532773,
    coverSrc: '/assets/media/music_reflections.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a2/ef/23/a2ef23f1-c1c9-beea-405c-c7090446f869/mzaf_13397780695955177862.plus.aac.p.m4a',
    officialUrl: 'https://music.apple.com/us/album/reflections/1440532502?i=1440532773',
    defaultDurationSeconds: 30,
  },
  '02': {
    itunesId: 1030116019,
    coverSrc: '/assets/media/music_daddy_issues.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ef/6c/e0/ef6ce010-7ccf-6cd6-7840-73997a29b276/mzaf_3568417204394617953.plus.aac.p.m4a',
    officialUrl: 'https://music.apple.com/us/album/daddy-issues/1030115907?i=1030116019',
    defaultDurationSeconds: 30,
  },
  '03': {
    itunesId: 1596529071,
    coverSrc: '/assets/media/music_pied_piper.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/bb/5b/fa/bb5bfa97-ce34-b85e-c014-e2b94058ba14/mzaf_11924442532205629131.plus.aac.p.m4a',
    officialUrl: 'https://music.apple.com/us/album/pied-piper/1596529064?i=1596529071',
    defaultDurationSeconds: 30,
  },
  '04': {
    itunesId: 1622790906,
    coverSrc: '/assets/media/music_abuse.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d3/44/50/d3445077-2cc9-0e70-d4e5-045c97814c4d/mzaf_13574981904092440845.plus.aac.p.m4a',
    officialUrl: 'https://music.apple.com/us/album/abuse/1622790734?i=1622790906',
    defaultDurationSeconds: 30,
  },
  '05': {
    itunesId: 1603164471,
    coverSrc: '/assets/media/music_is_there_someone_else.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/84/cd/ab/84cdabae-9bd8-a6c2-8365-73473fb182be/mzaf_11095411880346778965.plus.aac.p.m4a',
    officialUrl:
      'https://music.apple.com/us/album/is-there-someone-else/1603164027?i=1603164471',
    defaultDurationSeconds: 30,
  },
};

type PlaybackStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

interface ITunesLookupResult {
  trackId?: number;
  previewUrl?: string;
  trackViewUrl?: string;
}

function validateHttpsUrl(rawUrl: unknown): string | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.href : null;
  } catch {
    return null;
  }
}

function formatSeconds(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '0:00';
  const rounded = Math.floor(totalSeconds);
  const minutes = Math.floor(rounded / 60);
  const seconds = rounded % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

interface MusicPlaylistPlayerProps {
  tracks: BeyondBasicsTrackItem[];
  copy: BeyondBasicsMusicPlayerCopy;
}

export function MusicPlaylistPlayer({ tracks, copy }: MusicPlaylistPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activeTrackRef = useRef<string | null>(null);
  const isSwitchingRef = useRef(false);

  const [trackSources, setTrackSources] =
    useState<Record<string, MusicTrackSource>>(INITIAL_TRACK_SOURCES);
  const [activeTrackNumber, setActiveTrackNumber] = useState<string | null>(null);
  const [playbackStatus, setPlaybackStatus] = useState<PlaybackStatus>('idle');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errorTracks, setErrorTracks] = useState<Record<string, boolean>>({});
  const [coverErrors, setCoverErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    activeTrackRef.current = activeTrackNumber;
  }, [activeTrackNumber]);

  // Refresh official iTunes preview URLs when the Music modal mounts (never autoplays).
  useEffect(() => {
    const controller = new AbortController();
    const ids = Object.values(INITIAL_TRACK_SOURCES)
      .map((item) => item.itunesId)
      .join(',');

    fetch(`https://itunes.apple.com/lookup?id=${ids}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { results?: ITunesLookupResult[] } | null) => {
        if (!data?.results?.length) return;
        const byId = new Map<number, ITunesLookupResult>();
        for (const item of data.results) {
          if (typeof item.trackId === 'number') {
            byId.set(item.trackId, item);
          }
        }

        setTrackSources((prev) => {
          const next: Record<string, MusicTrackSource> = {};
          for (const [key, source] of Object.entries(prev)) {
            const match = byId.get(source.itunesId);
            if (match) {
              next[key] = {
                ...source,
                previewUrl: validateHttpsUrl(match.previewUrl),
                officialUrl:
                  match.trackViewUrl !== undefined
                    ? validateHttpsUrl(match.trackViewUrl)
                    : validateHttpsUrl(source.officialUrl),
              };
            } else {
              next[key] = {
                ...source,
                previewUrl: validateHttpsUrl(source.previewUrl),
                officialUrl: validateHttpsUrl(source.officialUrl),
              };
            }
          }
          return next;
        });
      })
      .catch(() => {
        // Keep verified official preview URLs if lookup is blocked/offline;
        // audio element error handler manages offline playback feedback.
      });

    return () => {
      controller.abort();
    };
  }, []);

  // Stop and release audio cleanly when the Music modal closes or unmounts.
  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        isSwitchingRef.current = true;
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
      }
    };
  }, []);

  // Stop playback cleanly if the active track's preview URL becomes unavailable.
  useEffect(() => {
    if (!activeTrackNumber) return;
    const activeSource = trackSources[activeTrackNumber];
    if (!validateHttpsUrl(activeSource?.previewUrl)) {
      const audio = audioRef.current;
      if (audio) {
        isSwitchingRef.current = true;
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
        isSwitchingRef.current = false;
      }
      setActiveTrackNumber(null);
      setPlaybackStatus('idle');
      setCurrentTime(0);
    }
  }, [activeTrackNumber, trackSources]);

  const handleToggleTrack = (trackNumber: string) => {
    const audio = audioRef.current;
    const source = trackSources[trackNumber];
    const safePreviewUrl = validateHttpsUrl(source?.previewUrl);
    if (!audio || !safePreviewUrl) return;

    const isSameTrack = activeTrackNumber === trackNumber;

    if (isSameTrack) {
      if (playbackStatus === 'playing' || playbackStatus === 'loading') {
        audio.pause();
        setPlaybackStatus('paused');
        return;
      }

      setErrorTracks((prev) => ({ ...prev, [trackNumber]: false }));
      setPlaybackStatus('loading');
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err: unknown) => {
          if (err instanceof DOMException && err.name === 'AbortError') return;
          setPlaybackStatus('error');
          setErrorTracks((prev) => ({ ...prev, [trackNumber]: true }));
        });
      }
      return;
    }

    // Stop any previous track before loading and playing the selected one.
    isSwitchingRef.current = true;
    audio.pause();
    audio.currentTime = 0;

    setErrorTracks((prev) => ({ ...prev, [trackNumber]: false }));
    setCurrentTime(0);
    setDuration(source.defaultDurationSeconds);
    activeTrackRef.current = trackNumber;
    setActiveTrackNumber(trackNumber);
    setPlaybackStatus('loading');

    audio.src = safePreviewUrl;
    isSwitchingRef.current = false;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (activeTrackRef.current === trackNumber) {
          setPlaybackStatus('error');
          setErrorTracks((prev) => ({ ...prev, [trackNumber]: true }));
        }
      });
    }
  };

  const handleSeek = (trackNumber: string, event: ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio || activeTrackNumber !== trackNumber) return;
    const targetTime = Number(event.target.value);
    if (!Number.isFinite(targetTime)) return;
    audio.currentTime = targetTime;
    setCurrentTime(targetTime);
  };

  return (
    <div className="rounded-2xl border border-starlight-gold/30 bg-midnight-navy/90 divide-y divide-starlight-gold/20 overflow-hidden">
      <audio
        ref={audioRef}
        preload="none"
        onWaiting={() => {
          if (!isSwitchingRef.current && activeTrackRef.current) {
            setPlaybackStatus('loading');
          }
        }}
        onLoadedMetadata={(e) => {
          const media = e.currentTarget;
          if (Number.isFinite(media.duration) && media.duration > 0) {
            setDuration(media.duration);
          }
        }}
        onPlaying={() => {
          if (!isSwitchingRef.current) {
            setPlaybackStatus('playing');
          }
        }}
        onPause={(e) => {
          if (isSwitchingRef.current) return;
          if (!e.currentTarget.ended) {
            setPlaybackStatus('paused');
          }
        }}
        onTimeUpdate={(e) => {
          const media = e.currentTarget;
          setCurrentTime(media.currentTime);
          if (Number.isFinite(media.duration) && media.duration > 0) {
            setDuration(media.duration);
          }
        }}
        onEnded={() => {
          setCurrentTime(0);
          setPlaybackStatus('idle');
          activeTrackRef.current = null;
          setActiveTrackNumber(null);
        }}
        onError={() => {
          if (isSwitchingRef.current) return;
          const failedTrack = activeTrackRef.current;
          if (failedTrack) {
            setPlaybackStatus('error');
            setErrorTracks((prev) => ({ ...prev, [failedTrack]: true }));
          }
        }}
      />

      {tracks.map((track) => {
        const source = trackSources[track.number];
        const safePreviewUrl = validateHttpsUrl(source?.previewUrl);
        const safeOfficialUrl = validateHttpsUrl(source?.officialUrl);
        const isActive = activeTrackNumber === track.number;
        const isPlaying = isActive && playbackStatus === 'playing';
        const isLoading = isActive && playbackStatus === 'loading';
        const isError =
          Boolean(errorTracks[track.number]) || (isActive && playbackStatus === 'error');
        const hasPreviewUrl = Boolean(safePreviewUrl);
        const totalDuration =
          isActive && duration > 0 ? duration : source?.defaultDurationSeconds ?? 30;
        const elapsed = isActive ? Math.min(currentTime, totalDuration) : 0;
        const progressPercent =
          totalDuration > 0 ? Math.min(100, Math.max(0, (elapsed / totalDuration) * 100)) : 0;

        return (
          <div
            key={`${track.number}-${track.title}`}
            className={`group px-4 sm:px-6 py-4 sm:py-5 transition-colors duration-200 ${
              isActive && !isError
                ? 'bg-deep-blue/55'
                : 'hover:bg-deep-blue/35'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              {/* Left Block: Index + Cover + Track Meta + Play Button on Mobile */}
              <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
                <span className="font-serif italic text-base font-semibold tabular-nums text-starlight-gold w-6 shrink-0">
                  {track.number}
                </span>

                <div
                  className={`relative w-16 h-16 sm:w-20 sm:h-20 aspect-square rounded-xl overflow-hidden border shrink-0 shadow-sm transition-all duration-300 bg-deep-blue/80 ${
                    isPlaying
                      ? 'border-starlight-gold shadow-[0_0_20px_-4px_rgba(244,198,109,0.45)]'
                      : 'border-starlight-gold/35'
                  }`}
                >
                  {coverErrors[track.number] || !source?.coverSrc ? (
                    <div
                      role="img"
                      className="w-full h-full flex items-center justify-center bg-deep-blue/80 text-starlight-gold/65"
                      aria-label={`${track.title} — ${track.artist}`}
                    >
                      <Music className="w-6 h-6 stroke-[1.5]" aria-hidden="true" />
                    </div>
                  ) : (
                    <img
                      src={source.coverSrc}
                      alt={`${track.title} — ${track.artist}`}
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setCoverErrors((prev) => ({ ...prev, [track.number]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <p
                      className={`font-serif text-xl sm:text-[1.35rem] font-medium leading-snug transition-colors duration-200 line-clamp-2 md:truncate ${
                        isPlaying
                          ? 'text-starlight-gold'
                          : 'text-warm-cream group-hover:text-starlight-gold'
                      }`}
                    >
                      {track.title}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 flex-wrap">
                    <p className="text-xs sm:text-sm uppercase tracking-[0.08em] text-peach-clouds/90 font-medium line-clamp-2 md:truncate">
                      {track.artist}
                    </p>
                    {hasPreviewUrl && !isError && (
                      <span className="text-[11px] tracking-[0.08em] uppercase text-starlight-gold/70 font-medium">
                        · {copy.previewBadge}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Block: Minimal Player Controls OR Official Platform Fallback */}
              {hasPreviewUrl ? (
                <div className="flex flex-col gap-2 sm:w-64 md:w-72 shrink-0 pl-9 sm:pl-0">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleToggleTrack(track.number)}
                      aria-label={
                        isPlaying || isLoading
                          ? `${copy.pauseTrackLabel}: ${track.title}`
                          : `${copy.playTrackLabel}: ${track.title}`
                      }
                      className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-starlight-gold focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-navy ${
                        isPlaying || isLoading
                          ? 'bg-starlight-gold text-midnight-navy border border-starlight-gold shadow-[0_6px_18px_-4px_rgba(244,198,109,0.55)]'
                          : 'bg-deep-blue/85 text-starlight-gold border border-starlight-gold/50 hover:bg-starlight-gold hover:text-midnight-navy hover:border-starlight-gold'
                      }`}
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin stroke-[2]" aria-hidden="true" />
                      ) : isPlaying ? (
                        <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="w-4 h-4 fill-current translate-x-[1px]" aria-hidden="true" />
                      )}
                    </button>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      {/* Custom Scrubbable Progress Bar */}
                      <div className="relative h-5 flex items-center">
                        <div className="w-full h-1.5 rounded-full bg-starlight-gold/20 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-starlight-gold transition-[width] duration-150"
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={totalDuration}
                          step={0.1}
                          value={elapsed}
                          disabled={!isActive}
                          onChange={(e) => handleSeek(track.number, e)}
                          aria-label={`${copy.seekLabel}: ${track.title}`}
                          className={`absolute inset-0 w-full h-full opacity-0 ${
                            isActive ? 'cursor-pointer' : 'cursor-default'
                          }`}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2 text-[11px] font-medium tabular-nums text-moonlight-mist/85">
                        <span>
                          {isLoading ? (
                            <span className="text-starlight-gold">{copy.loadingLabel}</span>
                          ) : (
                            formatSeconds(elapsed)
                          )}
                        </span>
                        <span>{formatSeconds(totalDuration)}</span>
                      </div>
                    </div>
                  </div>

                  {isError && (
                    <div
                      role="status"
                      className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-peach-clouds"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <AlertCircle
                          className="w-3.5 h-3.5 text-starlight-gold shrink-0"
                          aria-hidden="true"
                        />
                        <span>{copy.playbackErrorLabel}</span>
                      </span>
                      {safeOfficialUrl && (
                        <a
                          href={safeOfficialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-starlight-gold hover:text-warm-cream underline underline-offset-4 transition-colors"
                        >
                          <span>{copy.listenOnOfficialLabel}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-3 pl-9 sm:pl-0 shrink-0">
                  <span className="inline-flex items-center gap-1.5 text-xs text-moonlight-mist/85">
                    <AlertCircle
                      className="w-3.5 h-3.5 text-starlight-gold/80 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{copy.previewUnavailableLabel}</span>
                  </span>
                  {safeOfficialUrl && (
                    <a
                      href={safeOfficialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-starlight-gold/45 bg-deep-blue/80 hover:bg-starlight-gold text-xs font-medium text-warm-cream hover:text-midnight-navy transition-colors duration-150 min-h-[40px]"
                    >
                      <span>{copy.listenOnOfficialLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
