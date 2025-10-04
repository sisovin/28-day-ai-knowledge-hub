import Link from "next/link";
import { Sparkles, Github, Twitter, Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">AI Toolkit</h3>
                <p className="text-xs text-slate-400">28-Day Challenge</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-4">
              Master AI tools in 28 days and transform your productivity with
              our magical learning journey.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-amber-600 flex items-center justify-center transition-colors"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-amber-600 flex items-center justify-center transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-amber-600 flex items-center justify-center transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-amber-600 flex items-center justify-center transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm hover:text-amber-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#all"
                  className="text-sm hover:text-amber-400 transition-colors"
                >
                  All Challenges
                </Link>
              </li>
              <li>
                <Link
                  href="#progress"
                  className="text-sm hover:text-amber-400 transition-colors"
                >
                  My Progress
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="text-sm hover:text-amber-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#productivity"
                  className="text-sm hover:text-amber-400 transition-colors"
                >
                  Productivity Tools
                </Link>
              </li>
              <li>
                <Link
                  href="#creativity"
                  className="text-sm hover:text-amber-400 transition-colors"
                >
                  Creative AI
                </Link>
              </li>
              <li>
                <Link
                  href="#wellness"
                  className="text-sm hover:text-amber-400 transition-colors"
                >
                  Wellness & Health
                </Link>
              </li>
              <li>
                <Link
                  href="#advanced"
                  className="text-sm hover:text-amber-400 transition-colors"
                >
                  Advanced Techniques
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4">Stay Updated</h4>
            <p className="text-sm text-slate-400 mb-4">
              Get weekly AI tips and challenge updates delivered to your inbox.
            </p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-3 py-2 rounded-md bg-slate-800 border border-slate-700 text-sm focus:outline-none focus:border-amber-600"
              />
              <Button
                size="sm"
                className="bg-amber-600 hover:bg-amber-700 text-white"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <Separator className="bg-slate-800 mb-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">
            © 2025 AI Toolkit Challenge. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#terms"
              className="text-sm hover:text-amber-400 transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="#privacy"
              className="text-sm hover:text-amber-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#contact"
              className="text-sm hover:text-amber-400 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
