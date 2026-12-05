import { useCallback, useEffect, useState } from "react";
import { lessons } from "../data/course.js";

const KEY = "gen-ai-with-js:completed";

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useProgress() {
  const [completed, setCompleted] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(completed));
    } catch {
      /* storage blocked: progress lasts only for this session */
    }
  }, [completed]);

  const isCompleted = useCallback((id) => completed.includes(id), [completed]);
  const toggle = useCallback(
    (id) => setCompleted((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    []
  );

  const count = completed.filter((id) => lessons.some((l) => l.id === id)).length;
  const percent = Math.round((count / lessons.length) * 100);
  const nextLesson = lessons.find((l) => !completed.includes(l.id)) || lessons[0];

  return { completed, isCompleted, toggle, count, total: lessons.length, percent, nextLesson };
}
