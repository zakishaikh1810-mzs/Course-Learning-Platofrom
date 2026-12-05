import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, Check, CheckCircle2 } from "lucide-react";
import { lessons } from "../data/course.js";
import { formatDuration } from "../utils/format.js";
import VideoPlayer from "../components/VideoPlayer.jsx";
import Playlist from "../components/Playlist.jsx";
import NotFound from "./NotFound.jsx";

export default function Lesson({ progress }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [closing, setClosing] = useState(false);
  const lesson = lessons.find((l) => String(l.id) === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (lesson) document.title = `${lesson.title} | Gen AI with JS`;
    return () => { document.title = "Gen AI with JS"; };
  }, [lesson]);

  if (!lesson) return <NotFound message="This lesson does not exist." />;

  const prev = lessons.find((l) => l.id === lesson.id - 1);
  const next = lessons.find((l) => l.id === lesson.id + 1);
  const done = progress.isCompleted(lesson.id);

  const handleComplete = () => {
    progress.toggle(lesson.id);
    if (!done && next) navigate(`/lesson/${next.id}`);
  };

  const handleBack = (e) => {
    e.preventDefault();
    setClosing(true);
    setTimeout(() => navigate("/"), 200);
  };

  const disabled = "btn-secondary cursor-not-allowed opacity-40";

  return (
    <div className={`container-page py-4 sm:py-6 ${closing ? "anim-close" : "anim-fade"}`}>
      <Link to="/" onClick={handleBack} className="mb-4 inline-flex min-h-[44px] items-center gap-2 text-sm text-slate-600 hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Back to course
      </Link>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div key={lesson.id} className="anim-open min-w-0">
          <VideoPlayer src={lesson.videoUrl} title={lesson.title} />

          <div className="mt-4 border-b border-slate-200 pb-5">
            <p className="text-sm text-slate-500">
              Lesson {lesson.number} of {lessons.length} &middot; {formatDuration(lesson.minutes)}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">{lesson.title}</h1>
            <button
              onClick={handleComplete}
              className={`${done ? "btn-secondary" : "btn-primary"} mt-4 w-full sm:w-auto`}
              aria-pressed={done}
            >
              {done ? <CheckCircle2 className="h-4 w-4 text-accent" /> : <Check className="h-4 w-4" />}
              {done ? "Completed (undo)" : "Mark as completed"}
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {prev ? (
              <Link to={`/lesson/${prev.id}`} className="btn-secondary"><ChevronLeft className="h-4 w-4" /> Previous</Link>
            ) : (
              <span className={disabled} aria-disabled="true"><ChevronLeft className="h-4 w-4" /> Previous</span>
            )}
            {next ? (
              <Link to={`/lesson/${next.id}`} className="btn-secondary">Next <ChevronRight className="h-4 w-4" /></Link>
            ) : (
              <span className={disabled} aria-disabled="true">Next <ChevronRight className="h-4 w-4" /></span>
            )}
          </div>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-20 lg:self-start">
          <Playlist currentId={lesson.id} isCompleted={progress.isCompleted} />
        </aside>
      </div>
    </div>
  );
}
