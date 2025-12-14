"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  accentColor: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
  accentColor,
}: FeatureCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-border hover:shadow-lg hover:shadow-primary/10 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      />

      <div className="relative p-8 flex flex-col h-full">
        <div className="mb-6 inline-flex w-fit p-3 rounded-lg bg-secondary/50 group-hover:bg-secondary transition-colors duration-300">
          <Icon className={`w-6 h-6 ${accentColor} transition-colors duration-300`} />
        </div>

        <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-foreground transition-colors duration-300">
          {title}
        </h3>

        <p className="text-muted-foreground leading-relaxed flex-1">
          {description}
        </p>

        <div className="mt-6 flex items-center gap-2 text-sm font-medium text-muted-foreground group-hover:text-accent transition-colors duration-300">
          <span>Learn more</span>
          <svg
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
