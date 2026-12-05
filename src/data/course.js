// Central course data. Replace titles and file names with your real ones.
// Videos resolve as: VITE_VIDEO_BASE_URL + "/" + lesson-XX.mp4
// Or set a full `videoUrl` on a lesson to override it.
const BASE = (import.meta.env.VITE_VIDEO_BASE_URL || "").replace(/\/$/, "");

export const course = {
  title: "Gen AI with JS",
  tagline: "Learn Generative AI with JavaScript.",
  description:
    "A single, structured course on building generative AI features with JavaScript, from your first API call to a deployed application.",
};

const raw = [
  ["Course Introduction and Setup", 120],
  ["How Large Language Models Work", 135],
  ["Calling LLM APIs from Node.js", 150],
  ["Prompt Engineering Fundamentals", 140],
  ["Streaming Responses", 160],
  ["Structured Output and JSON Schemas", 155],
  ["Conversation Memory and State", 145],
  ["Embeddings Explained", 150],
  ["Vector Databases in Practice", 130],
  ["Building a Retrieval-Augmented Generation App", 150],
  ["Document Loading and Chunking", 160],
  ["Tool Calling and Function Execution", 140],
  ["Building AI Agents", 150],
  ["Multi-Step Workflows", 155],
  ["Image Generation APIs", 145],
  ["Speech and Audio Models", 135],
  ["Evaluating and Testing AI Output", 145],
  ["Security, Safety and Guardrails", 150],
  ["Cost, Latency and Caching", 140],
  ["Deploying an AI Application", 150],
  ["Final Project and Next Steps", 105],
];

export const lessons = raw.map(([title, minutes], i) => {
  const number = i + 1;
  const file = `lesson-${String(number).padStart(2, "0")}.mp4`;
  return { id: number, number, title, minutes, videoUrl: BASE ? `${BASE}/${file}` : "" };
});

export const totalMinutes = lessons.reduce((sum, l) => sum + l.minutes, 0);
