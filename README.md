# Anshika Tyagi — Portfolio

A modern, responsive portfolio website built with Next.js 15, React 19, TypeScript, Tailwind CSS, and Framer Motion.

## 📁 Folder Structure

```
portfolio/
├── app/
│   ├── globals.css          # Global styles and design tokens
│   ├── layout.tsx           # Root layout — fonts, metadata, Navbar, Footer
│   └── page.tsx             # Home page
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky navbar with active link & mobile menu
│   │   ├── Footer.tsx       # Footer with links and social icons
│   │   └── MouseGlow.tsx    # Mouse glow effect (desktop only)
│   ├── sections/
│   │   ├── Hero.tsx         # Hero section with typing effect
│   │   ├── About.tsx        # About me with stats
│   │   ├── Skills.tsx       # Skills with progress bars
│   │   ├── Projects.tsx     # Projects grid with modal
│   │   ├── Experience.tsx   # Experience timeline
│   │   ├── Education.tsx    # Education cards
│   │   ├── Services.tsx     # Services cards
│   │   ├── Certificates.tsx # Certificates
│   │   └── Contact.tsx      # Contact form
│   └── ui/
│       ├── Button.tsx
│       ├── Badge.tsx
│       ├── GlowCard.tsx
│       └── SectionHeading.tsx
│
├── constants/
│   └── index.ts             # Nav items, social links, stats, typed strings
│
├── data/
│   ├── projects.ts          # Project entries
│   ├── skills.ts            # Skills by category
│   ├── experience.ts        # Experience entries
│   ├── education.ts         # Education entries
│   ├── certificates.ts      # Certificate entries
│   └── services.ts          # Services entries
│
├── hooks/
│   ├── useScrollY.ts
│   ├── useMousePosition.ts
│   ├── useTypingEffect.ts
│   └── useCounter.ts
│
├── lib/
│   ├── utils.ts
│   └── animations.ts
│
├── types/
│   └── index.ts
│
└── public/
    ├── assets/              # Project and certificate images
    └── resume.pdf           # Resume PDF
```

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 |
| UI Library | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |

---

## 📄 License

MIT
