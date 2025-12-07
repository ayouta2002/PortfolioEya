"use client";

import { useEffect, useState } from "react";
import {
  Code2,
  Database,
  Cpu,
  Zap,
  GitBranch,
  Layers,
  Smartphone,
  Cloud,
} from "lucide-react";

interface FloatingIcon {
  id: number;
  Icon: any;
  delay: number;
  duration: number;
  x: number;
  y: number;
}

export default function FloatingDevIcons() {
  const [icons, setIcons] = useState<FloatingIcon[]>([]);

  useEffect(() => {
    const devIcons = [
      { Icon: Code2, delay: 0, duration: 6 },
      { Icon: Database, delay: 0.5, duration: 7 },
      { Icon: Cpu, delay: 1, duration: 8 },
      { Icon: Zap, delay: 1.5, duration: 6.5 },
      { Icon: GitBranch, delay: 2, duration: 7.5 },
      { Icon: Layers, delay: 2.5, duration: 6 },
      { Icon: Smartphone, delay: 3, duration: 8 },
      { Icon: Cloud, delay: 3.5, duration: 7 },
    ];

    const floatingIcons = devIcons.map((icon, index) => ({
      id: index,
      ...icon,
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
    }));

    setIcons(floatingIcons);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((icon) => (
        <style key={`style-${icon.id}`}>
          {`
            @keyframes float-${icon.id} {
              0%, 100% {
                transform: translateY(0px) translateX(0px) rotate(0deg);
                opacity: 0.1;
              }
              25% {
                transform: translateY(-30px) translateX(20px) rotate(90deg);
                opacity: 0.3;
              }
              50% {
                transform: translateY(-60px) translateX(-20px) rotate(180deg);
                opacity: 0.5;
              }
              75% {
                transform: translateY(-30px) translateX(20px) rotate(270deg);
                opacity: 0.3;
              }
            }
            .float-icon-${icon.id} {
              animation: float-${icon.id} ${icon.duration}s ease-in-out ${icon.delay}s infinite;
            }
          `}
        </style>
      ))}

      {icons.map((icon) => (
        <div
          key={icon.id}
          className={`float-icon-${icon.id} absolute`}
          style={{
            left: `${icon.x}%`,
            top: `${icon.y}%`,
          }}
        >
          <icon.Icon
            size={32}
            className="text-cyan-400/40 hover:text-cyan-300/60 transition-colors"
          />
        </div>
      ))}
    </div>
  );
}
