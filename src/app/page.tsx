import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ChallengeGrid from "@/components/ChallengeGrid";
import ProgressTracker from "@/components/ProgressTracker";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-gradient-to-b from-amber-50 to-amber-100 dark:from-slate-900 dark:to-slate-800">
      {/* Hero Section */}
      <section className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200&q=80"
            alt="Magical castle background"
            fill
            className="object-cover opacity-20 dark:opacity-10"
            priority
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-amber-600 dark:text-amber-400 mb-6">
            KEEP IT PRIVATE UNTIL IT'S DONE
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-slate-800 dark:text-slate-200 mb-8">
            28-Day AI Toolkit Challenge
          </h2>
          <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 mb-8">
            Embark on a magical journey through 28 days of AI tools and
            techniques to enhance your productivity and creativity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-amber-600 hover:bg-amber-700 text-white"
            >
              Start Your Journey
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-amber-600 text-amber-600 hover:bg-amber-100 dark:border-amber-400 dark:text-amber-400 dark:hover:bg-slate-800"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Progress Tracker */}
      <section className="w-full max-w-7xl px-4 py-8">
        <ProgressTracker />
      </section>

      {/* Challenge Categories */}
      <section className="w-full max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-4">
            Magical AI Challenges
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Discover 28 powerful AI tools to transform your daily workflow and
            boost your productivity.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-6 bg-amber-100/50 dark:bg-slate-800/50">
            <TabsTrigger value="all">All Challenges</TabsTrigger>
            <TabsTrigger value="productivity">Productivity</TabsTrigger>
            <TabsTrigger value="creativity">Creativity</TabsTrigger>
            <TabsTrigger value="wellness">Wellness</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-0">
            <ChallengeGrid />
          </TabsContent>

          <TabsContent value="productivity" className="mt-0">
            <div className="text-center py-12">
              <p className="text-slate-600 dark:text-slate-400">
                Filter by productivity challenges coming soon!
              </p>
            </div>
          </TabsContent>

          <TabsContent value="creativity" className="mt-0">
            <div className="text-center py-12">
              <p className="text-slate-600 dark:text-slate-400">
                Filter by creativity challenges coming soon!
              </p>
            </div>
          </TabsContent>

          <TabsContent value="wellness" className="mt-0">
            <div className="text-center py-12">
              <p className="text-slate-600 dark:text-slate-400">
                Filter by wellness challenges coming soon!
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {/* How It Works */}
      <section className="w-full max-w-7xl px-4 py-16 bg-amber-100/50 dark:bg-slate-800/50 my-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-4">
            How The Magic Works
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Follow these simple steps to master the 28-day AI toolkit challenge
            and transform your digital workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="bg-white/80 dark:bg-slate-900/80 border-amber-200 dark:border-slate-700">
            <CardContent className="pt-6">
              <div className="rounded-full bg-amber-100 dark:bg-amber-900/30 w-12 h-12 flex items-center justify-center mb-4 mx-auto">
                <span className="text-amber-600 dark:text-amber-400 text-xl font-bold">
                  1
                </span>
              </div>
              <h3 className="text-xl font-bold text-center mb-2 text-slate-800 dark:text-slate-200">
                Choose a Challenge
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-center">
                Browse through the 28 daily challenges and select one that
                interests you or follow them in order.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-slate-900/80 border-amber-200 dark:border-slate-700">
            <CardContent className="pt-6">
              <div className="rounded-full bg-amber-100 dark:bg-amber-900/30 w-12 h-12 flex items-center justify-center mb-4 mx-auto">
                <span className="text-amber-600 dark:text-amber-400 text-xl font-bold">
                  2
                </span>
              </div>
              <h3 className="text-xl font-bold text-center mb-2 text-slate-800 dark:text-slate-200">
                Complete the Task
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-center">
                Follow the instructions and spend the suggested time exploring
                and mastering the AI tool.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-slate-900/80 border-amber-200 dark:border-slate-700">
            <CardContent className="pt-6">
              <div className="rounded-full bg-amber-100 dark:bg-amber-900/30 w-12 h-12 flex items-center justify-center mb-4 mx-auto">
                <span className="text-amber-600 dark:text-amber-400 text-xl font-bold">
                  3
                </span>
              </div>
              <h3 className="text-xl font-bold text-center mb-2 text-slate-800 dark:text-slate-200">
                Track Your Progress
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-center">
                Mark challenges as complete, build your streak, and unlock
                magical achievements along the way.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="w-full max-w-7xl px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-4">
          Ready to Begin Your Magical Journey?
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8">
          Join thousands of wizards who have transformed their productivity with
          our 28-day AI toolkit challenge.
        </p>
        <Button
          size="lg"
          className="bg-amber-600 hover:bg-amber-700 text-white"
        >
          Start Now
        </Button>
      </section>

      {/* Footer */}
      <footer className="w-full bg-slate-900 text-slate-300 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p>© 2025 AI Toolkit Challenge. All rights reserved.</p>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-amber-400">
              Terms
            </a>
            <a href="#" className="hover:text-amber-400">
              Privacy
            </a>
            <a href="#" className="hover:text-amber-400">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
