"use client";

import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  CheckCircle,
  Clock,
  BookOpen,
  Link2,
  Award,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

interface ChallengeDetailProps {
  isOpen?: boolean;
  onClose?: () => void;
  challenge?: {
    day: number;
    title: string;
    tool: string;
    timeCommitment: string;
    description: string;
    instructions: string;
    examples: string;
    resources: { title: string; url: string }[];
    completed?: boolean;
  };
}

const ChallengeDetail = ({
  isOpen = true,
  onClose = () => {},
  challenge = {
    day: 1,
    title: "Prompt engineering hype",
    tool: "ChatGPT",
    timeCommitment: "17 min",
    description:
      "Learn the basics of prompt engineering to get better results from AI",
    instructions:
      "1. Open ChatGPT\n2. Try different prompt structures\n3. Compare results\n4. Refine your approach",
    examples:
      "Example 1: Simple prompt vs. detailed prompt\nExample 2: Using system messages effectively\nExample 3: Chain-of-thought prompting",
    resources: [
      { title: "ChatGPT Guide", url: "https://openai.com/chatgpt" },
      {
        title: "Prompt Engineering Guide",
        url: "https://www.promptingguide.ai",
      },
    ],
    completed: false,
  },
}: ChallengeDetailProps) => {
  const [activeTab, setActiveTab] = useState("instructions");
  const [isCompleting, setIsCompleting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(challenge.completed || false);

  const handleComplete = () => {
    setIsCompleting(true);
    // Simulate completion animation
    setTimeout(() => {
      setIsCompleted(true);
      setIsCompleting(false);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl max-h-[90vh] overflow-auto bg-card border rounded-xl shadow-lg">
        <Card className="border-0 shadow-none bg-gradient-to-b from-background to-background/90">
          <CardHeader className="relative pb-2">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 left-4"
              onClick={onClose}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>

            <div className="flex items-center justify-between pt-8 px-4">
              <div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className="bg-amber-100 text-amber-800 border-amber-200"
                  >
                    Day {challenge.day}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="bg-blue-100 text-blue-800 border-blue-200"
                  >
                    <Clock className="mr-1 h-3 w-3" />{" "}
                    {challenge.timeCommitment}
                  </Badge>
                </div>
                <CardTitle className="text-2xl mt-2">
                  {challenge.title}
                </CardTitle>
                <CardDescription className="text-lg mt-1">
                  <span className="font-medium">{challenge.tool}</span> -{" "}
                  {challenge.description}
                </CardDescription>
              </div>

              {isCompleted && (
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="h-6 w-6" />
                  <span className="font-medium">Completed</span>
                </div>
              )}
            </div>
          </CardHeader>

          <Separator />

          <CardContent className="pt-6 px-6">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="grid grid-cols-3 mb-6">
                <TabsTrigger
                  value="instructions"
                  className="flex items-center gap-2"
                >
                  <BookOpen className="h-4 w-4" />
                  Instructions
                </TabsTrigger>
                <TabsTrigger
                  value="examples"
                  className="flex items-center gap-2"
                >
                  <Award className="h-4 w-4" />
                  Examples
                </TabsTrigger>
                <TabsTrigger
                  value="resources"
                  className="flex items-center gap-2"
                >
                  <Link2 className="h-4 w-4" />
                  Resources
                </TabsTrigger>
              </TabsList>

              <TabsContent value="instructions" className="space-y-4">
                <div className="bg-muted/50 p-6 rounded-lg border border-muted">
                  <h3 className="text-lg font-semibold mb-4">
                    Challenge Instructions
                  </h3>
                  <div className="whitespace-pre-line">
                    {challenge.instructions}
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-100 p-4 rounded-lg">
                  <h4 className="flex items-center gap-2 text-amber-800 font-medium">
                    <Sparkles className="h-4 w-4" /> Wizard Tip
                  </h4>
                  <p className="text-amber-700 mt-1">
                    Start with simple prompts and gradually increase complexity.
                    Pay attention to how the AI responds to different phrasings.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="examples" className="space-y-4">
                <div className="bg-muted/50 p-6 rounded-lg border border-muted">
                  <h3 className="text-lg font-semibold mb-4">
                    Example Challenges
                  </h3>
                  <div className="whitespace-pre-line">
                    {challenge.examples}
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg">
                  <h4 className="flex items-center gap-2 text-blue-800 font-medium">
                    <Sparkles className="h-4 w-4" /> Magic Insight
                  </h4>
                  <p className="text-blue-700 mt-1">
                    Compare the outputs from different prompt styles to see
                    which works best for your specific needs.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="resources" className="space-y-4">
                <div className="bg-muted/50 p-6 rounded-lg border border-muted">
                  <h3 className="text-lg font-semibold mb-4">
                    Helpful Resources
                  </h3>
                  <ul className="space-y-3">
                    {challenge.resources.map((resource, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <Link2 className="h-4 w-4 text-primary" />
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          {resource.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-purple-50 border border-purple-100 p-4 rounded-lg">
                  <h4 className="flex items-center gap-2 text-purple-800 font-medium">
                    <Sparkles className="h-4 w-4" /> Arcane Knowledge
                  </h4>
                  <p className="text-purple-700 mt-1">
                    Bookmark these resources for future reference. The best
                    wizards keep their spellbooks organized!
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>

          <CardFooter className="flex flex-col gap-4 pt-2 pb-6 px-6">
            <div className="w-full">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">
                  Challenge Progress
                </span>
                <span className="text-sm font-medium">
                  {isCompleted ? "Completed" : "In Progress"}
                </span>
              </div>
              <Progress value={isCompleted ? 100 : 25} className="h-2" />
            </div>

            <div className="flex justify-end w-full gap-3">
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
              <Button
                disabled={isCompleted || isCompleting}
                onClick={handleComplete}
                className="relative overflow-hidden"
              >
                {isCompleting && (
                  <div className="absolute inset-0 flex items-center justify-center bg-primary">
                    <Sparkles className="h-5 w-5 animate-pulse text-primary-foreground" />
                  </div>
                )}
                <span className={isCompleting ? "opacity-0" : ""}>
                  {isCompleted ? "Completed!" : "Mark as Complete"}
                </span>
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default ChallengeDetail;
