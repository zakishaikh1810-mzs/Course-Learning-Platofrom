import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Lesson from "./pages/Lesson.jsx";
import NotFound from "./pages/NotFound.jsx";
import { useProgress } from "./hooks/useProgress.js";

export default function App() {
  const progress = useProgress();
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home progress={progress} />} />
          <Route path="/lesson/:id" element={<Lesson progress={progress} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        Gen AI with JS. Progress is saved in this browser only.
      </footer>
    </div>
  );
}
