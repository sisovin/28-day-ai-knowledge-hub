# 28-Day AI Knowledge Hub 🧙‍♂️✨

Welcome to the **28-Day AI Toolkit Challenge**! This project is a responsive, modern website designed to guide users through a 28-day journey exploring AI tools and techniques. Whether you're a beginner or a seasoned practitioner, each day presents a magical challenge to help you build practical AI skills—harnessing the power of interactive design, wizard-themed visuals, and robust progress tracking.

---

## ✨ Project Highlights

- **Wizard-Themed UI**: Immerse yourself in a magical interface, complete with subtle animations, wizard sparkle icons, and amber-themed visuals using [shadcn/ui](https://ui.shadcn.com/).
- **Responsive Design**: Fully optimized for desktops, tablets, and mobile devices.
- **Daily Challenge Cards**: Interactive cards expand to reveal instructions, examples, and curated resources for each AI tool.
- **Progress Tracking**: Completion markers and streak counters motivate daily engagement.
- **Filter/Search Functionality**: Quickly find challenges by category, time commitment, or use case.
- **User Authentication**: Sign up or sign in to save progress, track streaks, and share completed challenges.
- **Comprehensive Header & Footer**: Modern navigation, social links, newsletter, and legal info—all styled in the wizard theme.

---

## 📦 Tech Stack

- **TypeScript** (99%) — Modern, type-safe front-end code
- **React**
- **Next.js** (recommended for SSR, routing, and API routes)
- **shadcn/ui** — Wizard/amber theme, component library
- **Tailwind CSS** — Utility-first styling & responsiveness
- **Authentication** — (e.g., NextAuth, Auth.js or similar)
- **State Management** — (e.g., Zustand, Redux for progress/streaks)
- **Database** — (e.g., Supabase, Firebase for user data & progress; add your choice!)
- **Animations** — Framer Motion or CSS for magical effects

---

## 🧙‍♂️ Features In Depth

### 1. **Header**

- Sticky navigation with backdrop blur effect
- Wizard-themed logo and sparkle icon
- Desktop navigation menu with dropdowns for challenge categories
- Mobile hamburger menu for navigation
- Sign In/Sign Up buttons
- Smooth hover transitions

### 2. **Footer**

- Brand section featuring social links (Twitter, GitHub, LinkedIn, Email)
- Quick Links (FAQs, Docs, About, etc.)
- Categories section for fast navigation
- Newsletter subscription form
- Responsive grid layout
- Bottom bar with copyright and legal links

### 3. **Daily Challenge Cards**

- Each day features a unique AI tool or technique
- Expandable to show instructions, practical examples, and resource links
- Completion marker (with magical animation)
- Streak counter to motivate consistency

### 4. **Progress Tracking**

- Visual indicators for completed challenges
- Streak counter for consecutive days
- Save progress locally (for guests) or to the cloud (for signed-in users)

### 5. **Filter & Search**

- Search bar and filters for:
  - Challenge category (e.g., NLP, vision, automation, etc.)
  - Time commitment (e.g., <10min, 10–30min, >30min)
  - Use case (e.g., productivity, creativity, learning)

### 6. **User Authentication**

- Sign up/sign in via email or OAuth (Google, GitHub, etc.)
- Save and sync progress across devices
- Share completed challenges with friends or on social media

### 7. **Magical Effects**

- Subtle glows, sparkles, and animated transitions when completing challenges
- Wizard-themed avatars and UI elements

---

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/sisovin/28-day-ai-knowledge-hub.git
   cd 28-day-ai-knowledge-hub
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure environment variables:**
   - Setup authentication providers (see `/env.example`)
   - Configure database credentials

4. **Run the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open in your browser:**
   ```
   http://localhost:3000
   ```

---

## 🗂️ Project Structure

```
src/
  ├── components/       # Header, Footer, ChallengeCard, ProgressTracker, etc.
  ├── pages/            # Next.js pages (Home, SignIn, Challenge/[id], etc.)
  ├── styles/           # Tailwind & custom CSS
  ├── lib/              # Utility functions, authentication logic
  ├── data/             # Challenge data, categories, resources
  └── hooks/            # Custom React hooks
public/
  └── assets/           # Wizard icons, illustrations
```

---

## 📝 Customization & Theming

- **Amber/Wizard Theme**: All UI components follow a warm, magical color palette (amber, indigo, gold, deep blue).
- **shadcn/ui**: Extend and customize using [shadcn/ui](https://ui.shadcn.com/docs) documentation.
- **Animations**: Magical effects powered by Framer Motion or custom CSS.

---

## 🌐 Social & Community

- [Twitter](#)
- [GitHub](#)
- [LinkedIn](#)
- [Email](#)

Subscribe to our newsletter for updates, new challenges, and AI resources!

---

## 🛡️ License

This project is released under the [MIT License](LICENSE).

---

## 🤝 Contributing

We welcome contributions! Please read our [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## 📣 Acknowledgements

- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Next.js](https://nextjs.org/)
- All contributors and community testers!

---

## 🧙‍♀️ Begin Your Magical AI Journey!

**Explore the daily challenges, master powerful AI tools, and let your wizardry shine!**
