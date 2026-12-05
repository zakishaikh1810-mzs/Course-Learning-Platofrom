import { useEffect, useRef, useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

export default function VideoPlayer({ src, title }) {
  const ref = useRef(null);
  const [status, setStatus] = useState(src ? "loading" : "missing");
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    setStatus(src ? "loading" : "missing");
    setSpeed(1);
  }, [src]);

  useEffect(() => {
    if (ref.current) ref.current.playbackRate = speed;
  }, [speed, src, status]);

  const failed = status === "missing" || status === "error";

  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden rounded-md bg-slate-900">
        {src && !failed && (
          <video
            key={src}
            ref={ref}
            src={src}
            controls
            playsInline
            preload="metadata"
            controlsList="nodownload"
            aria-label={title}
            className="h-full w-full"
            onLoadedMetadata={() => setStatus("ready")}
            onError={() => setStatus("error")}
          />
        )}
        {status === "loading" && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-white/80">
            <Loader2 className="h-8 w-8 animate-spin" aria-label="Loading video" />
          </div>
        )}
        {failed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center text-white">
            <AlertCircle className="h-8 w-8 text-white/70" aria-hidden="true" />
            <p className="font-medium">
              {status === "missing" ? "This video is not available yet" : "This video could not be loaded"}
            </p>
            <p className="max-w-md text-sm text-white/70">
              {status === "missing"
                ? "No video URL is set. Set VITE_VIDEO_BASE_URL or add a videoUrl in src/data/course.js."
                : "Check your connection and refresh. If it persists, confirm the URL is public and the bucket allows range requests."}
            </p>
          </div>
        )}
      </div>
      <div className="mt-2 flex items-center justify-end gap-2 text-sm text-slate-600">
        <label htmlFor="speed">Speed</label>
        <select
          id="speed"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="min-h-[36px] rounded-md border border-slate-300 bg-white px-2"
        >
          {SPEEDS.map((s) => (
            <option key={s} value={s}>{s}x</option>
          ))}
        </select>
      </div>
    </div>
  );
}
