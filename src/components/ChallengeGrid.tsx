"use client";

import { useState } from "react";
import ChallengeCard from "./ChallengeCard";
import { Search, Filter } from "lucide-react";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface Challenge {
  day: number;
  title: string;
  tool: string;
  timeCommitment: string;
  description: string;
  category: string;
  completed?: boolean;
}

export default function ChallengeGrid() {
  // Mock data based on the image
  const challenges: Challenge[] = [
    {
      day: 1,
      title: "Prompt engineering hype",
      tool: "ChatGPT",
      timeCommitment: "17 min",
      description:
        "Learn effective prompt engineering techniques to get better results from ChatGPT.",
      category: "Writing",
    },
    {
      day: 2,
      title: "Lightning-fast insights",
      tool: "Perplexity",
      timeCommitment: "12 min",
      description:
        "Discover how to get quick, accurate insights using Perplexity AI.",
      category: "Research",
    },
    {
      day: 3,
      title: "Habit tracker hack",
      tool: "Notion AI",
      timeCommitment: "15 min",
      description:
        "Create an intelligent habit tracking system with Notion AI.",
      category: "Productivity",
    },
    {
      day: 4,
      title: "Marketing visuals magic",
      tool: "Midjourney",
      timeCommitment: "13 min",
      description: "Generate stunning marketing visuals using Midjourney.",
      category: "Design",
    },
    {
      day: 5,
      title: "Brain comic fun",
      tool: "DALL-E",
      timeCommitment: "18 min",
      description: "Create entertaining brain comics with DALL-E.",
      category: "Design",
    },
    {
      day: 6,
      title: "Explainer video genie",
      tool: "Runway",
      timeCommitment: "22 min",
      description: "Craft engaging explainer videos effortlessly with Runway.",
      category: "Video",
    },
    {
      day: 7,
      title: "Dopamine infographic spark",
      tool: "Canva Magic",
      timeCommitment: "21 min",
      description: "Design eye-catching infographics that boost engagement.",
      category: "Design",
    },
    {
      day: 8,
      title: "CBT content wizard",
      tool: "Jasper",
      timeCommitment: "12 min",
      description: "Create cognitive behavioral therapy content efficiently.",
      category: "Writing",
    },
    {
      day: 9,
      title: "Sleep reel snapshot",
      tool: "Pictory",
      timeCommitment: "19 min",
      description: "Generate compelling sleep-related social media content.",
      category: "Social Media",
    },
    {
      day: 10,
      title: "Mindfulness voice clone",
      tool: "ElevenLabs",
      timeCommitment: "14 min",
      description:
        "Create a personalized mindfulness guide with voice cloning.",
      category: "Audio",
    },
    {
      day: 11,
      title: "Hydration nudge bot",
      tool: "Claude",
      timeCommitment: "16 min",
      description: "Build a helpful hydration reminder system with Claude.",
      category: "Productivity",
    },
    {
      day: 12,
      title: "Meal planner boost",
      tool: "Gemini",
      timeCommitment: "23 min",
      description: "Create an intelligent meal planning assistant with Gemini.",
      category: "Health",
    },
    {
      day: 13,
      title: "Workout highlight maker",
      tool: "Descript",
      timeCommitment: "11 min",
      description: "Generate engaging workout highlight videos easily.",
      category: "Video",
    },
    {
      day: 14,
      title: "Micro meditation builder",
      tool: "Headspace AI",
      timeCommitment: "18 min",
      description: "Design personalized micro-meditation sessions.",
      category: "Health",
    },
    {
      day: 15,
      title: "Mood log sync",
      tool: "Zapier",
      timeCommitment: "20 min",
      description: "Automate mood tracking across your favorite apps.",
      category: "Productivity",
    },
    {
      day: 16,
      title: "Social transcript saver",
      tool: "Otter",
      timeCommitment: "13 min",
      description: "Efficiently capture and organize social media content.",
      category: "Social Media",
    },
    {
      day: 17,
      title: "Trigger pattern finder",
      tool: "Rewind",
      timeCommitment: "22 min",
      description: "Identify personal triggers and patterns in your behavior.",
      category: "Health",
    },
    {
      day: 18,
      title: "Resilience mind-map",
      tool: "Miro",
      timeCommitment: "15 min",
      description: "Create a visual map for building personal resilience.",
      category: "Productivity",
    },
    {
      day: 19,
      title: "Serotonin lesson clip",
      tool: "Loom",
      timeCommitment: "17 min",
      description: "Produce educational content about serotonin and mood.",
      category: "Education",
    },
    {
      day: 20,
      title: "Thought reframing turbo",
      tool: "QuillBot",
      timeCommitment: "21 min",
      description:
        "Learn to quickly reframe negative thoughts with AI assistance.",
      category: "Health",
    },
    {
      day: 21,
      title: "Calm chat aid",
      tool: "Wysa",
      timeCommitment: "12 min",
      description: "Utilize AI for calming conversations and anxiety relief.",
      category: "Health",
    },
    {
      day: 22,
      title: "Gratitude email spice",
      tool: "GrammarlyGO",
      timeCommitment: "19 min",
      description: "Craft meaningful gratitude emails with AI enhancement.",
      category: "Writing",
    },
    {
      day: 23,
      title: "Focus soundscapes flow",
      tool: "Brain.fm",
      timeCommitment: "14 min",
      description: "Create personalized audio environments for deep focus.",
      category: "Audio",
    },
    {
      day: 24,
      title: "Noise shield guard",
      tool: "Krisp",
      timeCommitment: "16 min",
      description: "Eliminate background noise from your audio communications.",
      category: "Audio",
    },
    {
      day: 25,
      title: "Habit score sorter",
      tool: "Airtable AI",
      timeCommitment: "11 min",
      description: "Build an automated system to track and score habits.",
      category: "Productivity",
    },
    {
      day: 26,
      title: "If-then script engine",
      tool: "Brancher",
      timeCommitment: "23 min",
      description: "Create conditional automation scripts for daily tasks.",
      category: "Productivity",
    },
    {
      day: 27,
      title: "Avatar affirmation loop",
      tool: "Synthesia",
      timeCommitment: "18 min",
      description: "Generate personalized affirmation videos with AI avatars.",
      category: "Video",
    },
    {
      day: 28,
      title: "Reflection summary lightning",
      tool: "Cohere",
      timeCommitment: "13 min",
      description:
        "Quickly generate insightful summaries of personal reflections.",
      category: "Writing",
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [timeFilter, setTimeFilter] = useState("all");

  // Get unique categories for filter dropdown
  const categories = Array.from(
    new Set(challenges.map((challenge) => challenge.category)),
  );

  // Time commitment filters
  const timeFilters = [
    "Short (≤15 min)",
    "Medium (16-20 min)",
    "Long (>20 min)",
  ];

  // Filter challenges based on search term and filters
  const filteredChallenges = challenges.filter((challenge) => {
    const matchesSearch =
      challenge.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      challenge.tool.toLowerCase().includes(searchTerm.toLowerCase()) ||
      challenge.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" || challenge.category === categoryFilter;

    let matchesTime = true;
    if (timeFilter !== "all") {
      const minutes = parseInt(challenge.timeCommitment.split(" ")[0]);
      if (timeFilter === "Short (≤15 min)") {
        matchesTime = minutes <= 15;
      } else if (timeFilter === "Medium (16-20 min)") {
        matchesTime = minutes > 15 && minutes <= 20;
      } else if (timeFilter === "Long (>20 min)") {
        matchesTime = minutes > 20;
      }
    }

    return matchesSearch && matchesCategory && matchesTime;
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-background">
      <div className="mb-8 space-y-4">
        <h2 className="text-3xl font-bold text-center text-primary">
          28-Day AI Toolkit Challenge
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto">
          Discover a new AI tool each day to enhance your productivity,
          creativity, and well-being. Complete all challenges to master the
          magical world of AI tools!
        </p>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search challenges..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-4">
          <div className="w-48">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="w-48">
            <Select value={timeFilter} onValueChange={setTimeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Durations</SelectItem>
                {timeFilters.map((time) => (
                  <SelectItem key={time} value={time}>
                    {time}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Challenge grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredChallenges.map((challenge) => (
          <ChallengeCard
            key={challenge.day}
            day={challenge.day}
            title={challenge.title}
            tool={challenge.tool}
            timeCommitment={challenge.timeCommitment}
            description={challenge.description}
            category={challenge.category}
            completed={challenge.completed}
          />
        ))}
      </div>

      {filteredChallenges.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No challenges match your search criteria. Try adjusting your
            filters.
          </p>
        </div>
      )}
    </div>
  );
}