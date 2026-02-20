import { useState, useRef, useEffect } from 'react';

const YOUTUBE_REGEX = /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;

function getYouTubeEmbedUrl(url) {
  const match = url.match(YOUTUBE_REGEX);
  if (!match) return null;
  const videoId = match[5];
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&controls=0&showinfo=0&rel=0&loop=1&playlist=${videoId}&playsinline=1`;
}

export default function VideoBackground({ source, type = 'auto', muted = false, className = '' }) {
  const [isYouTube, setIsYouTube] = useState(false);
  const [embedUrl, setEmbedUrl] = useState(null);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!source) {
      setIsYouTube(false);
      setEmbedUrl(null);
      return;
    }
    const asYoutube = type === 'youtube' || YOUTUBE_REGEX.test(source);
    setIsYouTube(asYoutube);
    if (asYoutube) setEmbedUrl(getYouTubeEmbedUrl(source));
    else setEmbedUrl(null);
  }, [source, type]);

  if (!source) return null;

  if (isYouTube && embedUrl) {
    return (
      <div className={`video-background video-background--youtube ${className}`}>
        <iframe
          src={embedUrl}
          title="Background"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        <div className="video-background__overlay" aria-hidden />
      </div>
    );
  }

  return (
    <div className={`video-background video-background--local ${className}`}>
      <video
        ref={videoRef}
        src={source}
        autoPlay
        muted={muted}
        loop
        playsInline
        className="video-background__video"
      />
      <div className="video-background__overlay" aria-hidden />
    </div>
  );
}
