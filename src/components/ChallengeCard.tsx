"use client";

import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Clock, CheckCircle, ChevronRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChallengeCardProps {
  day: number;
  title: string;
  timeCommitment: string;
  description: string;
  category?: string;
  isCompleted?: boolean;
  onClick?: () => void;
}

export default function ChallengeCard({
  day = 1,
  title = "ChatGPT – Prompt engineering hype",
  timeCommitment = "17 min",
  description = "Learn advanced prompt engineering techniques to get better results from ChatGPT",
  category = "Productivity",
  isCompleted = false,
  onClick,
}: ChallengeCardProps) {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <Card
      className={cn(
        "w-full max-w-[280px] h-[180px] overflow-hidden transition-all duration-300 border-2 bg-card relative",
        isCompleted ? "border-emerald-500/50" : "border-amber-500/30",
        isHovering
          ? "transform scale-[1.03] shadow-lg shadow-amber-500/20"
          : "",
      )}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onClick={onClick}
    >
      {/* Magical sparkle effects in corners when hovering */}
      {isHovering && (
        <>
          <div className="absolute top-0 left-0 w-6 h-6 bg-gradient-to-br from-amber-300/40 to-transparent rounded-full blur-sm animate-pulse" />
          <div className="absolute bottom-0 right-0 w-6 h-6 bg-gradient-to-tl from-amber-300/40 to-transparent rounded-full blur-sm animate-pulse" />
        </>
      )}

      {/* Day badge */}
      <div className="absolute -top-3 -left-3 bg-gradient-to-br from-amber-400 to-amber-600 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-md z-10 font-bold">
        {day}
      </div>

      {/* Completion indicator */}
      {isCompleted && (
        <div className="absolute top-2 right-2 text-emerald-500">
          <CheckCircle className="h-6 w-6" />
        </div>
      )}

      <CardHeader className="pt-6 pb-2">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-lg line-clamp-1 pr-6">{title}</h3>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground text-xs">
          <Clock className="h-3 w-3" />
          <span>{timeCommitment}</span>
        </div>
      </CardHeader>

      <CardContent className="pb-2">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {description}
        </p>
      </CardContent>

      <CardFooter className="flex justify-between items-center pt-0">
        <Badge
          variant="outline"
          className="bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/30"
        >
          {category}
        </Badge>

        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "p-0 h-8 w-8 rounded-full",
            isHovering ? "opacity-100" : "opacity-70",
          )}
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </CardFooter>

      {/* Magical glow effect when hovering */}
      {isHovering && (
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/5 via-transparent to-amber-300/10 pointer-events-none" />
      )}

      {/* Subtle sparkles animation when hovering */}
      {isHovering && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20 pointer-events-none">
          <Sparkles className="h-24 w-24 text-amber-400 animate-pulse" />
        </div>
      )}
    </Card>
  );
}
