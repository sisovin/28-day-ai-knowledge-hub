"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Menu, X, Sparkles, User, LogIn } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-amber-600 dark:bg-amber-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                AI Toolkit
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                28-Day Challenge
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link href="/" legacyBehavior passHref>
                    <NavigationMenuLink className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                      Home
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-slate-700 dark:text-slate-300">
                    Challenges
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4">
                      <li>
                        <NavigationMenuLink asChild>
                          <Link
                            href="#all"
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-amber-100 dark:hover:bg-slate-800"
                          >
                            <div className="text-sm font-medium leading-none">
                              All Challenges
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Browse all 28 AI toolkit challenges
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link
                            href="#productivity"
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-amber-100 dark:hover:bg-slate-800"
                          >
                            <div className="text-sm font-medium leading-none">
                              Productivity
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Tools to boost your workflow
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link
                            href="#creativity"
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-amber-100 dark:hover:bg-slate-800"
                          >
                            <div className="text-sm font-medium leading-none">
                              Creativity
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Unleash your creative potential
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link
                            href="#wellness"
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-amber-100 dark:hover:bg-slate-800"
                          >
                            <div className="text-sm font-medium leading-none">
                              Wellness
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              AI tools for wellbeing
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="#progress" legacyBehavior passHref>
                    <NavigationMenuLink className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                      My Progress
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="#about" legacyBehavior passHref>
                    <NavigationMenuLink className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                      About
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="text-slate-700 dark:text-slate-300"
            >
              <LogIn className="h-4 w-4 mr-2" />
              Sign In
            </Button>
            <Button
              size="sm"
              className="bg-amber-600 hover:bg-amber-700 text-white"
            >
              <User className="h-4 w-4 mr-2" />
              Sign Up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-slate-700 dark:text-slate-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t pt-4">
            <nav className="flex flex-col gap-2">
              <Link
                href="/"
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-amber-100 dark:hover:bg-slate-800 rounded-md"
              >
                Home
              </Link>
              <Link
                href="#all"
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-amber-100 dark:hover:bg-slate-800 rounded-md"
              >
                All Challenges
              </Link>
              <Link
                href="#productivity"
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-amber-100 dark:hover:bg-slate-800 rounded-md"
              >
                Productivity
              </Link>
              <Link
                href="#creativity"
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-amber-100 dark:hover:bg-slate-800 rounded-md"
              >
                Creativity
              </Link>
              <Link
                href="#wellness"
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-amber-100 dark:hover:bg-slate-800 rounded-md"
              >
                Wellness
              </Link>
              <Link
                href="#progress"
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-amber-100 dark:hover:bg-slate-800 rounded-md"
              >
                My Progress
              </Link>
              <Link
                href="#about"
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-amber-100 dark:hover:bg-slate-800 rounded-md"
              >
                About
              </Link>
              <div className="flex flex-col gap-2 mt-4">
                <Button variant="outline" size="sm">
                  <LogIn className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
                <Button
                  size="sm"
                  className="bg-amber-600 hover:bg-amber-700 text-white"
                >
                  <User className="h-4 w-4 mr-2" />
                  Sign Up
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
