<div align="center">

# Anurag Kumar Mishra — Personal Portfolio

**AI-Focused BCA Student · Full-Stack Developer · Problem Solver**

[![Next.js](https://img.shields.io/badge/Next.js-16-050505?style=for-the-badge&logo=nextdotjs&logoColor=F4F1EA)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-050505?style=for-the-badge&logo=typescript&logoColor=E8744A)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-050505?style=for-the-badge&logo=tailwindcss&logoColor=F4F1EA)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animated-050505?style=for-the-badge&logo=framer&logoColor=E8744A)](https://www.framer.com/motion/)
[![Vercel](https://img.shields.io/badge/Live_on-Vercel-E8744A?style=for-the-badge&logo=vercel&logoColor=050505)](https://zippy-ruby-ygvn9m0.tmp.now)

A modern, dark-first editorial portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion** — pairing `#050505` near-black surfaces and `#F4F1EA` off-white typography (`Instrument Serif` + `Inter` + `JetBrains Mono`) with a warm `#E8744A` accent.

**[View Live Portfolio](https://zippy-ruby-ygvn9m0.tmp.now)** · [Report Bug](https://github.com/anuragkumarmishra2005/Anurag-Kumar-Mishra-Portfolio/issues) · [Connect on LinkedIn](https://linkedin.com/in/anurag-mishra-7b0b01276) · [Email Me](mailto:anuragkumarmishra414@gmail.com)

</div>

---

## Key Highlights

- **Interactive Dot-Matrix Hero Portrait** — Renders a transparent portrait cutout on an HTML5 `<canvas>` as a luminance-mapped halftone dot matrix with subtle mouse parallax, dot shimmer, and `#E8744A` rim-lighting.
- **3D Particle Wave & Discipline Switcher** — Live golden dot-matrix wave (`Build` / `Learn` / `Solve`) with instant state transitions.
- **Accessibility-First Motion Toggle** — Persistent `MOTION ON / OFF` control respecting `prefers-reduced-motion` across Framer Motion, canvas loops, and CSS animations.
- **Single-File Content Management** — All resume details, projects, internships, certifications, and links are centralized in `src/data/portfolio-data.ts` and `src/lib/profile.ts` for effortless updates.
- **SEO & Social Previews** — Includes dynamic `opengraph-image.tsx`, custom dot-matrix `icon.png` / `favicon.ico`, and Schema.org `Person` JSON-LD metadata.

---

## Featured Sections

| Section | Contents |
| :--- | :--- |
| **Hero & Proof Strip** | Editorial serif headline, dot-matrix portrait, and animated milestone counters (`3+` Projects, `5+` Sensors, `100+` Animals Tracked) |
| **About** | BCA journey at K.R. Mangalam University (`7.75 → 8.39 → 8.67` SGPA) and interactive 3-discipline switcher |
| **Selected Work** | **RetailForge** (Tauri v2 + React 19 + SQLite), **SparkAI** (`0.81 R²`, `85.7%` accuracy), **Chat Buddy AI** (Groq Llama 3.1 SSE), plus expandable builds |
| **Experience** | Vertical timeline featuring **Averix Global Tech** (Backend Developer Intern) and **Rotors** (Robotics Engineering Intern) |
| **How I Work** | 3-step connected workflow (`Understand the need` · `Shape the experience` · `Build the product`) |
| **Skills & Profiles** | Categorized skill chips, IBM Python certifications, Smart India Hackathon (SIH), GitHub, LeetCode, and GeeksforGeeks |
| **Contact** | One-click email copy, Resume PDF download, quick message composer, and live New Delhi (IST) clock |

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion + Custom HTML5 Canvas (`DotPortrait`, `ParticleWave`)
- **Icons:** Lucide React
- **Fonts:** `Instrument Serif`, `Inter`, `JetBrains Mono` via `next/font/google`

---

## Project Structure

```text
├── public/
│   ├── anurag.png                  # Transparent portrait cutout for dot-matrix canvas
│   └── images/projects/            # Real screenshots for SparkAI & Chat Buddy AI
└── src/
    ├── app/
    │   ├── layout.tsx              # Fonts, SEO/OG metadata, Schema.org JSON-LD
    │   ├── page.tsx                # Single-page editorial assembly
    │   ├── globals.css             # Theme tokens & marquee/cursor rules
    │   ├── icon.png / favicon.ico  # Dot-matrix portrait favicon
    │   └── opengraph-image.tsx     # Dynamic 1200x630 OpenGraph card
    ├── components/                 # Navbar, Hero, DotPortrait, About, Projects, Experience, Process, Skills, Profiles, Contact, Footer
    ├── context/MotionContext.tsx   # Global Motion On/Off accessibility state
    ├── data/portfolio-data.ts      # Centralized resume & project data
    └── lib/profile.ts              # Hero identity & verified profile constants
```

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/anuragkumarmishra2005/Anurag-Kumar-Mishra-Portfolio.git
cd Anurag-Kumar-Mishra-Portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run lint
npm run build
```

---

## Connect

- **GitHub:** [@anuragkumarmishra2005](https://github.com/anuragkumarmishra2005)
- **LinkedIn:** [Anurag Mishra](https://linkedin.com/in/anurag-mishra-7b0b01276)
- **LeetCode:** [Anurag_Kumar_Mishra](https://leetcode.com/u/Anurag_Kumar_Mishra/)
- **GeeksforGeeks:** [anuragkumarm9b5](https://geeksforgeeks.org/user/anuragkumarm9b5)
- **Email:** [anuragkumarmishra414@gmail.com](mailto:anuragkumarmishra414@gmail.com)
