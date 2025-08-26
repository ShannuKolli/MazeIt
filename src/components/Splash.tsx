import { useEffect, useState } from "react";

export function Splash() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleKey = () => setIsVisible(false);
    const handleClick = () => setIsVisible(false);
    window.addEventListener("keydown", handleKey);
    window.addEventListener("mousedown", handleClick);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("mousedown", handleClick);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b0c10] via-[#0b0c10] to-[#111318]" />
      <div className="absolute -inset-32 pointer-events-none bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.12),transparent_35%),radial-gradient(circle_at_70%_30%,rgba(168,85,247,0.10),transparent_40%),radial-gradient(circle_at_50%_80%,rgba(34,197,94,0.10),transparent_40%)]" />

      <div className="relative z-10 text-center px-6" role="button" aria-label="Enter" onClick={() => setIsVisible(false)}>
        <div className="flex items-center justify-center gap-4 mb-6">
          <img src="/favicon.svg" alt="MazeIt Icon" className="w-12 h-12 drop-shadow-[0_4px_12px_rgba(255,255,255,0.25)]" />
          <h1 className="font-mazetit text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-wide bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 bg-clip-text text-transparent animate-gradient-shift">
            MazeIt
          </h1>
        </div>
        <p className="text-gray-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Advanced Pathfinding & Maze Visualization
        </p>
        <div className="text-gray-400 text-sm sm:text-base animate-pulse">
          Press any key or click to continue
        </div>
      </div>
    </div>
  );
}


