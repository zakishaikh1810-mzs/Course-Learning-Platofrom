import { Link } from "react-router-dom";
import { CheckCircle2, Circle } from "lucide-react";
import { lessons } from "../data/course.js";
import { formatDuration } from "../utils/format.js";

export default function Playlist({ currentId, isCompleted }) {
  return (
    <section aria-label="Lesson playlist" className="rounded-md border border-slate-200">
      <h2 className="border-b border-slate-200 px-4 py-3 text-sm font-semibold">Lessons</h2>
      <ol className="max-h-[28rem] divide-y divide-slate-100 overflow-y-auto lg:max-h-[calc(100vh-14rem)]">
        {lessons.map((l) => {
          const current = l.id === currentId;
          return (
            <li key={l.id}>
              <Link
                to={`/lesson/${l.id}`}
                aria-current={current ? "true" : undefined}
                className={`flex min-h-[56px] items-center gap-3 border-l-2 px-4 py-2.5 text-sm ${
                  current ? "border-accent bg-accent-soft" : "border-transparent hover:bg-slate-50"
                }`}
              >
                <span className="w-5 shrink-0 tabular-nums text-slate-500">{l.number}</span>
                <span className="min-w-0 flex-1">
                  <span className={`block truncate ${current ? "font-semibold" : ""}`}>{l.title}</span>
                  <span className="text-xs text-slate-500">{formatDuration(l.minutes)}</span>
                </span>
                {isCompleted(l.id) ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" aria-label="Completed" />
                ) : (
                  <Circle className="h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
                )}
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
