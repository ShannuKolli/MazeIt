import { FiZap } from "react-icons/fi";

interface SpeedIndicatorProps {
  speed: number;
  className?: string;
}

export function SpeedIndicator({ speed, className = "" }: SpeedIndicatorProps) {
  const getSpeedInfo = (speed: number) => {
    switch (speed) {
      case 2:
        return {
          animal: "🐢",
          name: "Tortoise",
          description: "Slow & Steady",
          color: "text-yellow-500",
          bgColor: "bg-yellow-500/10",
          borderColor: "border-yellow-500/30"
        };
      case 1:
        return {
          animal: "🐰",
          name: "Rabbit",
          description: "Balanced",
          color: "text-green-500",
          bgColor: "bg-green-500/10",
          borderColor: "border-green-500/30"
        };
      case 0.5:
        return {
          animal: "🐆",
          name: "Cheetah",
          description: "Lightning Fast",
          color: "text-red-500",
          bgColor: "bg-red-500/10",
          borderColor: "border-red-500/30"
        };
      default:
        return {
          animal: "⚡",
          name: "Custom",
          description: "Unknown Speed",
          color: "text-blue-500",
          bgColor: "bg-blue-500/10",
          borderColor: "border-blue-500/30"
        };
    }
  };

  const speedInfo = getSpeedInfo(speed);

  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${speedInfo.bgColor} ${speedInfo.borderColor} ${className}`}>
      <span className="text-2xl">{speedInfo.animal}</span>
      <div className="flex flex-col">
        <span className={`text-sm font-semibold ${speedInfo.color}`}>{speedInfo.name}</span>
        <span className="text-xs text-gray-400">{speedInfo.description}</span>
      </div>
      <FiZap className={`text-sm ${speedInfo.color}`} />
    </div>
  );
}
