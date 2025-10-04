"use client";

import { useState, useEffect, useMemo } from "react";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { Star, Award, Trophy, Sparkles } from "lucide-react";

interface ProgressTrackerProps {
  completedChallenges?: number[];
  currentStreak?: number;
  totalChallenges?: number;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const defaultAchievements: Achievement[] = [
  {
    id: "first-challenge",
    name: "First Spell Cast",
    description: "Completed your first AI challenge",
    icon: Star,
  },
  {
    id: "week-streak",
    name: "Apprentice Wizard",
    description: "Maintained a 7-day streak",
    icon: Award,
  },
  {
    id: "half-way",
    name: "Half-Way Sorcerer",
    description: "Completed 14 challenges",
    icon: Trophy,
  },
  {
    id: "completion",
    name: "Master Wizard",
    description: "Completed all 28 challenges",
    icon: Sparkles,
  },
];

const ProgressTracker = ({
  completedChallenges = [],
  currentStreak = 0,
  totalChallenges = 28,
}: ProgressTrackerProps) => {
  const [progressValue, setProgressValue] = useState(0);
  const [motivationalMessage, setMotivationalMessage] = useState("");

  // Memoize earned achievements to prevent re-renders
  const earnedAchievementIds = useMemo(() => {
    const earned = new Set<string>();
    if (completedChallenges.length >= 1) earned.add("first-challenge");
    if (currentStreak >= 7) earned.add("week-streak");
    if (completedChallenges.length >= 14) earned.add("half-way");
    if (completedChallenges.length >= totalChallenges) earned.add("completion");
    return earned;
  }, [completedChallenges.length, currentStreak, totalChallenges]);

  useEffect(() => {
    // Calculate progress percentage
    const progress = (completedChallenges.length / totalChallenges) * 100;
    setProgressValue(progress);

    // Set motivational message based on progress
    if (completedChallenges.length === 0) {
      setMotivationalMessage("Begin your magical journey!");
    } else if (completedChallenges.length < totalChallenges / 4) {
      setMotivationalMessage("A promising start to your wizarding adventure!");
    } else if (completedChallenges.length < totalChallenges / 2) {
      setMotivationalMessage("Your magical powers are growing stronger!");
    } else if (completedChallenges.length < totalChallenges * 0.75) {
      setMotivationalMessage("You're mastering the arcane arts!");
    } else if (completedChallenges.length < totalChallenges) {
      setMotivationalMessage("The final spells await your mastery!");
    } else {
      setMotivationalMessage("You've become a true AI Wizard Master!");
    }
  }, [completedChallenges.length, currentStreak, totalChallenges]);

  return (
    <div className="w-full max-w-7xl mx-auto bg-background border rounded-xl p-6 shadow-md bg-opacity-90 backdrop-blur-sm">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-xl font-bold text-primary mb-1 flex items-center gap-2">
            <span className="inline-block w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <Trophy className="h-5 w-5 text-primary" />
            </span>
            Your Magical Progress
          </h3>
          <p className="text-muted-foreground">{motivationalMessage}</p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="px-3 py-1 text-sm bg-primary/10">
            <Star className="h-4 w-4 mr-1 text-yellow-500" />
            <span className="font-medium">{currentStreak} Day Streak</span>
          </Badge>

          <Badge variant="outline" className="px-3 py-1 text-sm bg-primary/10">
            <span className="font-medium">
              {completedChallenges.length}/{totalChallenges} Challenges
            </span>
          </Badge>
        </div>
      </div>

      <div className="relative mb-6">
        <Progress value={progressValue} className="h-3" />
        <div className="absolute -top-1 left-0 w-full flex justify-between px-1">
          {[0, 7, 14, 21, 28].map((day) => (
            <div
              key={day}
              className={`w-4 h-4 rounded-full ${day <= completedChallenges.length ? "bg-primary" : "bg-muted border border-primary/30"} flex items-center justify-center text-[10px] text-primary-foreground`}
            >
              {day === 0 ? "" : day}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 justify-center md:justify-start">
        <TooltipProvider>
          {defaultAchievements.map((achievement) => {
            const isEarned = earnedAchievementIds.has(achievement.id);
            const IconComponent = achievement.icon;
            return (
              <Tooltip key={achievement.id}>
                <TooltipTrigger asChild>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${isEarned ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"} cursor-help transition-all duration-300 ${isEarned ? "animate-pulse" : ""}`}
                  >
                    <IconComponent className="h-4 w-4" />
                  </div>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <div className="text-center">
                    <p className="font-bold">{achievement.name}</p>
                    <p className="text-xs">{achievement.description}</p>
                    {!isEarned && (
                      <p className="text-xs italic mt-1">Not yet earned</p>
                    )}
                  </div>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </TooltipProvider>
      </div>
    </div>
  );
};

export default ProgressTracker;