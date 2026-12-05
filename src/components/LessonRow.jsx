import { Link } from "react-router-dom";
import { CheckCircle2, Circle, Play } from "lucide-react";
import { formatDuration } from "../utils/format.js";

export default function LessonRow({ lesson, done }) {
  return (
    <li>
      <Link
        to={`/lesson/${lesson.id}`}
        className="flex min-h-[64px] items-center gap-3 px-3 py-3 hover:bg-slate-50 sm:gap-4 sm:px-4"
      >
        <span className="w-7 shrink-0 text-sm tabular-nums text-slate-500">{lesson.number}</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-medium">{lesson.title}</span>
          <span className="block text-sm text-slate-500">{formatDuration(lesson.minutes)}</span>
        </span>
        <span className={`flex shrink-0 items-center gap-1.5 text-sm ${done ? "text-accent" : "text-slate-500"}`}>
          {done ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
          <span className="hidden sm:inline">{done ? "Completed" : "Not started"}</span>
        </span>
        <span className="hidden shrink-0 items-center gap-1.5 text-sm font-medium text-accent sm:flex">
          <Play className="h-4 w-4" /> Watch lesson
        </span>
      </Link>
    </li>
  );
}
