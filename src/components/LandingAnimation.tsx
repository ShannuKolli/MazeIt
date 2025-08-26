import { useEffect, useState } from "react";
import { FiPlay, FiTarget, FiMapPin, FiZap, FiCode, FiCpu, FiTrendingUp } from "react-icons/fi";

export function LandingAnimation() {
  const [isVisible, setIsVisible] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, vx: number, vy: number, type: string, size: number, opacity: number}>>([]);

  useEffect(() => {
    // Mouse tracking for parallax effect
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    // Generate floating particles with different types
    const generateParticles = () => {
      const newParticles = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 3,
        vy: (Math.random() - 0.5) * 3,
        type: Math.random() > 0.5 ? 'star' : 'circle',
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.2
      }));
      setParticles(newParticles);
    };

    generateParticles();
    window.addEventListener('mousemove', handleMouseMove);

    const handleAnyKey = () => setIsVisible(false);
    window.addEventListener('keydown', handleAnyKey);

    // Animate particles with more complex movement
    const particleInterval = setInterval(() => {
      setParticles(prev => prev.map(particle => {
        const newX = particle.x + particle.vx;
        const newY = particle.y + particle.vy;
        
        // Bounce off edges with slight randomness
        let newVx = particle.vx;
        let newVy = particle.vy;
        
        if (newX <= 0 || newX >= window.innerWidth) {
          newVx = -particle.vx * (0.8 + Math.random() * 0.4);
        }
        if (newY <= 0 || newY >= window.innerHeight) {
          newVy = -particle.vy * (0.8 + Math.random() * 0.4);
        }
        
        return {
          ...particle,
          x: newX,
          y: newY,
          vx: newVx,
          vy: newVy
        };
      }));
    }, 40);

    return () => {
      clearInterval(particleInterval);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleAnyKey);
    };
  }, []);

  if (!isVisible) return null;

  const features = [
    { icon: <FiZap className="text-yellow-400" />, text: "6 Advanced Algorithms", subtext: "Dijkstra, A*, BFS, DFS, Greedy, Bidirectional" },
    { icon: <FiMapPin className="text-green-400" />, text: "Custom Maze Builder", subtext: "Draw walls, set start/end points" },
    { icon: <FiTarget className="text-red-400" />, text: "Real-time Visualization", subtext: "Watch algorithms explore step by step" },
    { icon: <FiPlay className="text-blue-400" />, text: "Interactive Experience", subtext: "Performance metrics & comparison" },
    { icon: <FiCode className="text-purple-400" />, text: "Modern Tech Stack", subtext: "React, TypeScript, Tailwind CSS" },
    { icon: <FiCpu className="text-cyan-400" />, text: "Performance Optimized", subtext: "Memoized components & efficient rendering" },
  ];

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center z-50 overflow-hidden">
      {/* Animated background particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className={`absolute ${
            particle.type === 'star' ? 'animate-pulse' : 'animate-float'
          }`}
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            opacity: particle.opacity,
            transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`,
            background: particle.type === 'star' 
              ? 'radial-gradient(circle, #3b82f6 0%, transparent 70%)'
              : 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)',
            borderRadius: particle.type === 'star' ? '50%' : '0%',
            filter: 'blur(0.5px)'
          }}
        />
      ))}

      {/* Main content with advanced animations */}
      <div className="text-center text-white relative z-10 select-none">
        <div className="mb-12">
          {/* Enhanced MazeIt title with favicon */}
          <div className="relative mb-8 flex flex-col items-center justify-center gap-4">
            <div className="p-3 rounded-2xl bg-gray-800/40 border border-gray-700/60 shadow-[0_0_24px_rgba(59,130,246,0.25)]">
              <img src="/favicon.svg" alt="MazeIt logo" className="w-16 h-16 md:w-20 md:h-20" />
            </div>
            <h1 className="font-mazetit text-7xl sm:text-8xl font-extrabold mb-2 tracking-wide text-white drop-shadow-[0_4px_12px_rgba(59,130,246,0.15)]">
              MazeIt
            </h1>
          </div>
          
          <p className="text-3xl text-gray-200 mb-6 animate-fade-in font-light tracking-wide">
            Advanced Algorithm Visualization Platform
          </p>
          <p className="text-xl text-gray-400 mb-8 animate-slide-in max-w-2xl mx-auto leading-relaxed">
            Experience the power of pathfinding algorithms with real-time visualization and interactive maze building
          </p>
          
          {/* Enhanced tech stack indicators */}
          <div className="flex items-center justify-center gap-6 text-sm text-gray-400 animate-fade-in mb-8">
            <span className="flex items-center gap-2 px-3 py-1 bg-gray-800/50 rounded-full border border-gray-700">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              React 18
            </span>
            <span className="flex items-center gap-2 px-3 py-1 bg-gray-800/50 rounded-full border border-gray-700">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              TypeScript
            </span>
            <span className="flex items-center gap-2 px-3 py-1 bg-gray-800/50 rounded-full border border-gray-700">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
              Tailwind CSS
            </span>
          </div>

          <div className="mt-2 text-gray-400 text-sm sm:text-base animate-fade-in">
            Press any key to begin
          </div>
        </div>

        {/* Enhanced feature grid (static, no color-cycling) */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 mb-12 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group relative p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-md border border-gray-700/50 transition-all duration-500 hover:scale-105 hover:border-blue-500/50`}
              style={{
                transform: `perspective(1000px) rotateY(${(mousePosition.x - window.innerWidth / 2) * 0.01}deg) rotateX(${(mousePosition.y - window.innerHeight / 2) * 0.01}deg)`,
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <div className="text-lg font-semibold mb-2">{feature.text}</div>
              <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                {feature.subtext}
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 rounded-xl transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Enhanced scroll indicator */}
        <div className="animate-bounce">
          <div className="text-6xl text-blue-400 mb-4">↓</div>
          <p className="text-gray-300 font-medium text-lg">Scroll to explore the magic</p>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-10 left-10 text-blue-400/30 animate-pulse">
        <FiTrendingUp size={40} />
      </div>
      <div className="absolute top-20 right-20 text-purple-400/30 animate-pulse" style={{ animationDelay: '1s' }}>
        <FiCode size={40} />
      </div>
      <div className="absolute bottom-20 left-20 text-cyan-400/30 animate-pulse" style={{ animationDelay: '2s' }}>
        <FiCpu size={40} />
      </div>
    </div>
  );
}
