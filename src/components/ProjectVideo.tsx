import { useEffect, useRef } from "react";

// A silent, looping, autoplaying video that pauses once it scrolls out of
// view, so offscreen clips don't keep decoding.
const ProjectVideo = ({
  src,
  className = "",
  videoClassName = "",
  poster,
}: {
  src: string;
  // Still shown until the video plays (and where it can't, e.g. .mov in Firefox).
  poster?: string;
  className?: string;
  videoClassName?: string;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={className}>
      <video
        ref={videoRef}
        className={videoClassName}
        src={src}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
  );
};

export default ProjectVideo;
