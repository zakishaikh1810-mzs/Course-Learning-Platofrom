import { Link } from "react-router-dom";
import { Clock, ListVideo, ArrowRight } from "lucide-react";
import { course, lessons, totalMinutes } from "../data/course.js";
import LessonRow from "../components/LessonRow.jsx";
import ProgressBar from "../components/ProgressBar.jsx";

export default function Home({ progress }) {
  const { count, total, percent, nextLesson, isCompleted } = progress;

  return (
    <div className="container-page anim-fade py-8 sm:py-12">
      <section className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{course.title}</h1>
        <p className="mt-2 text-lg text-slate-600">{course.tagline}</p>
        <p className="mt-3 text-slate-600">{course.description}</p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
          <span className="flex items-center gap-2"><ListVideo className="h-4 w-4" /> {lessons.length} lessons</span>
          <span className="flex items-center gap-2"><Clock className="h-4 w-4" /> {Math.round(totalMinutes / 60)} hours</span>
        </div>
        <Link to={`/lesson/${nextLesson.id}`} className="btn-primary mt-6 w-full sm:w-auto">
          {count > 0 ? "Continue learning" : "Start learning"}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <section className="mt-10 rounded-md border border-slate-200 p-4 sm:p-5" aria-label="Your progress">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-semibold">Your progress</h2>
          <span className="text-2xl font-semibold tabular-nums">{percent}%</span>
        </div>
        <ProgressBar percent={percent} />
        <p className="mt-2 text-sm text-slate-600">{count} of {total} lessons completed</p>
      </section>

      <section className="mt-10" aria-label="Course content">
        <h2 className="mb-3 text-xl font-semibold">Course content</h2>
        <ol className="divide-y divide-slate-200 rounded-md border border-slate-200">
          {lessons.map((l) => (
            <LessonRow key={l.id} lesson={l} done={isCompleted(l.id)} />
          ))}
        </ol>
      </section>
    </div>
  );
}
