import { useState, useRef, useEffect } from 'react';

const DEFAULT_TRACKS = [
  { name: 'Track 1', src: '' },
  { name: 'Track 2', src: '' },
];

export default function MusicWidget({ tracks = DEFAULT_TRACKS, volume: initialVolume = 0.7 }) {
  const [isPlaying, setIsPlaying] = useState(() => tracks.some((t) => t.src));
  const [volume, setVolume] = useState(initialVolume);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(null);

  const currentTrack = tracks[currentIndex];
  const hasValidTracks = tracks.some((t) => t.src);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (!currentTrack?.src) return;
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = currentTrack.src;
    if (isPlaying) audio.play().catch(() => {});
    else audio.pause();
  }, [currentIndex, currentTrack?.src]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) audio.play().catch(() => setIsPlaying(false));
    else audio.pause();
  }, [isPlaying]);

  const togglePlay = () => {
    if (!hasValidTracks) return;
    setIsPlaying((p) => !p);
  };

  const next = () => {
    setCurrentIndex((i) => (i + 1) % tracks.length);
    setProgress(0);
  };

  const prev = () => {
    setCurrentIndex((i) => (i - 1 + tracks.length) % tracks.length);
    setProgress(0);
  };

  const onTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    setProgress((audio.currentTime / audio.duration) * 100);
  };

  const onEnded = () => {
    setCurrentIndex((i) => (i + 1) % tracks.length);
    setProgress(0);
  };

  return (
    <div className="music-widget">
      <div className="music-widget__header">
        <span className="music-widget__label">Music</span>
      </div>
      <audio
        ref={audioRef}
        onTimeUpdate={onTimeUpdate}
        onEnded={onEnded}
        onLoadedMetadata={() => setProgress(0)}
      />
      <div className="music-widget__controls">
        <button type="button" className="music-widget__btn" onClick={prev} aria-label="Previous" title="Previous">
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>
        </button>
        <button
          type="button"
          className="music-widget__btn music-widget__btn--play"
          onClick={togglePlay}
          disabled={!hasValidTracks}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M8 5v14l11-7L8 5z"/></svg>
          )}
        </button>
        <button type="button" className="music-widget__btn" onClick={next} aria-label="Next" title="Next">
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M6 18l8.5-6L6 6v12zm2-6 4.5 3.25L8 18V6zM16 6v12h2V6h-2z"/></svg>
        </button>
      </div>
      <div className="music-widget__progress-wrap">
        <div className="music-widget__progress" style={{ width: `${progress}%` }} />
      </div>
      <div className="music-widget__meta">
        <span className="music-widget__title">{currentTrack?.name || 'No track'}</span>
      </div>
      <div className="music-widget__volume">
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="music-widget__volume-slider"
          aria-label="Volume"
        />
      </div>
    </div>
  );
}
