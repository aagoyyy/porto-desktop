import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { readVideo } from "../lib/video";

function File({ video, still, playing }) {
  const reducedMotion = useReducedMotion();
  const player = useRef(null);

  // Stop when the window is minimised, start again when it returns.
  useEffect(() => {
    if (!playing) player.current.pause();
    else if (!reducedMotion) player.current.play().catch(() => {});
  }, [playing, reducedMotion]);

  return (
    <video
      ref={player}
      src={video.url}
      poster={still || undefined}
      controls
      playsInline
      loop
      muted
      preload="metadata"
    />
  );
}

function VideoView({ item, video, number, playing, swap }) {
  const [opened, setOpened] = useState(false);
  const { kind, image, src } = readVideo(video.url);
  const still = video.image || image;
  const total = item.videos.length;
  const go = (step) => swap(`video:${item.slug}:${(number + step + total) % total}`);

  let screen;
  if (kind === "file") screen = <File video={video} still={still} playing={playing} />;
  else if (kind === "embed" && opened) {
    screen = (
      <iframe
        src={src(0)}
        title={video.title}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    );
  } else {
    screen = (
      <>
        {still && <img src={still} alt="" />}
        {kind === "link" ? (
          <a className="button" href={video.url} target="_blank" rel="noopener noreferrer">
            Open video
          </a>
        ) : (
          <button type="button" className="button" onClick={() => setOpened(true)}>
            Play
          </button>
        )}
      </>
    );
  }

  return (
    <div className="video-view">
      <div className="video-screen">{screen}</div>
      <footer>
        <span>
          {item.title}
          {video.note && `, ${video.note.toLowerCase()}`}
        </span>
        {total > 1 && (
          <>
            <button type="button" aria-label="Previous video" onClick={() => go(-1)}>
              <ChevronLeft size={20} />
            </button>
            <button type="button" aria-label="Next video" onClick={() => go(1)}>
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </footer>
    </div>
  );
}

export default VideoView;
