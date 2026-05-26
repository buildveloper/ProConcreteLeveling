"use client";

import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  date: string;
  rating: number;
  text: string;
  service: string;
  source: string;
}

export default function TestimonialCard({
  name,
  date,
  rating,
  text,
  service,
  source,
}: TestimonialCardProps) {
  return (
    <div className="group relative bg-card border border-border rounded-2xl p-6 md:p-8 card-hover">
      {/* Quote mark decoration */}
      <div className="absolute top-4 right-6 text-5xl leading-none font-serif text-accent/10 select-none">
        &rdquo;
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating
                ? "fill-amber-400 text-amber-400"
                : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"
            }`}
          />
        ))}
        <span className="ml-2 text-sm font-medium text-accent">{rating}.0</span>
      </div>

      {/* Review text */}
      <p className="text-foreground/80 leading-relaxed mb-6">&ldquo;{text}&rdquo;</p>

      {/* Author info */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div>
          <p className="font-semibold text-foreground">{name}</p>
          <p className="text-sm text-muted">{service}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted">{date}</p>
          <p className="text-xs text-accent font-medium">via {source}</p>
        </div>
      </div>
    </div>
  );
}
