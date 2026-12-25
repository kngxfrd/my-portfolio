import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BookOpen,
  Bot,
  CarFront,
  Route,
  ChartLine,
  Clapperboard,
  Dices,
  ListTodo,
  MessageSquareText,
  Palette,
  PawPrint,
  QrCode,
  Zap,
} from "lucide-react";
import type { ComponentType, CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiGithub } from "react-icons/si";

import { FadeIn } from "@/components/ui/motion-primitives";

const GITHUB = "https://github.com/kngxfrd";

type CoverKind = "web" | "mobile" | "terminal" | "gallery";

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  stack: string[];
  /** Accent colour used to paint the generated cover. */
  accent: string;
  cover: CoverKind;
  /** Short line shown inside the generated cover. */
  tagline: string;
  /** Optional real screenshot in /public; replaces the generated cover. */
  image?: string;
  imageAlt?: string;
  /** Width / height of `image`, so the screenshot is not cropped. */
  imageRatio?: number;
  live?: string;
  /** A non-code link, e.g. a design portfolio; makes the whole card clickable. */
  link?: { href: string; label: string };
  repo?: string;
};

const PROJECTS: Project[] = [
  {
    id: "togethere-web",
    icon: Route,
    iconLabel: "Togethere web",
    title: "Fill the car, free the road: Togethere on the web and on your phone.",
    description:
      'The web version of Togethere, built for the AWS "Amplify Your Ideas" hackathon. Drivers post trips at a price they set, riders going the same way ask for a seat and chat to agree a meeting point, then board with a four-digit code. Works in any country and runs on a laptop or a phone, where it installs to the home screen like an app.',
    meta: "Web and mobile, AWS hackathon 2026",
    stack: ["React", "TypeScript", "PWA", "AWS Amplify", "Postgres"],
    accent: "#f5b52e",
    cover: "web",
    tagline: "Fill the car.",
    image: "/projects/togethere-web-2.webp",
    imageAlt:
      "Togethere web landing page: Fill the car. Free the road., two friends sitting on a car roof at sunset",
    imageRatio: 960 / 600,
    live: "https://togethere.amplify.app",
    repo: `${GITHUB}/togethere-web`,
  },
  {
    id: "pneuma",
    icon: BookOpen,
    iconLabel: "Pneuma",
    title: "Scripture on the screen before the pastor finishes saying it.",
    description:
      "Pneuma listens to the sermon and puts the verse, the next verse and the Hebrew or Greek word behind it on the church projector by itself. I redesigned its landing page, blog and app: a white and leather look with letters drifting across the hero.",
    meta: "UI/UX redesign, 2026",
    stack: ["HTML", "CSS", "JavaScript", "WebGL"],
    accent: "#6c1b22",
    cover: "web",
    tagline: "The verse is up.",
    image: "/projects/pneuma.webp",
    imageAlt:
      "Pneuma landing page: The verse is up before the pastor finishes saying it, with leather-red letters sweeping across the page",
    imageRatio: 960 / 600,
    live: "https://pneuma.twelvesixeight.com",
  },
  {
    id: "twinline",
    icon: AudioLines,
    iconLabel: "twinline",
    title: "Find the real person behind your Spotify Audio Twin.",
    description:
      "Upload the Audio Twin card from your Wrapped and twinline matches you with the listener it describes, then links you to their Instagram, X, TikTok, Snapchat or WhatsApp.",
    meta: "Independent project, 2026",
    stack: ["JavaScript", "Node.js", "Railway"],
    accent: "#1ed760",
    cover: "web",
    tagline: "Meet your audio twin",
    image: "/projects/twinline.webp",
    imageAlt: "twinline home page: Your audio twin is a real person",
    imageRatio: 1891 / 873,
    live: "https://twinline-production.up.railway.app",
    repo: `${GITHUB}/twinline`,
  },
  {
    id: "reach",
    icon: MessageSquareText,
    iconLabel: "reach",
    title: "Bulk SMS for businesses in Ghana.",
    description:
      "A web app that lets small businesses send bulk SMS campaigns to their customers, manage contact lists and track delivery from one simple dashboard.",
    meta: "Independent project, 2026",
    stack: ["React", "Vite", "Node.js"],
    accent: "#6b8f71",
    cover: "web",
    tagline: "Reach every customer",
    image: "/projects/reach.webp",
    imageAlt:
      "reach home page: Reach thousands of customers with just one click",
    imageRatio: 1899 / 880,
    live: "https://reach-sms.onrender.com",
    repo: `${GITHUB}/reach-sms`,
  },
  {
    id: "free-qr",
    icon: QrCode,
    iconLabel: "Free QR Generator",
    title: "A site for generating free QR codes.",
    description:
      "Turns website links, contacts and more into downloadable QR codes. React and TypeScript on the front, a Django REST API documented with Swagger on the back.",
    meta: "Independent project, 2025",
    stack: ["React", "TypeScript", "Django REST"],
    accent: "#3b82f6",
    cover: "web",
    tagline: "Links to QR, free",
    image: "/projects/free-qr.webp",
    imageAlt: "Free QR Generator: choose what your QR code should do",
    imageRatio: 1894 / 874,
    live: "https://free-qr-code.site",
    repo: `${GITHUB}/qr-code-generator`,
  },
  {
    id: "pawpal",
    icon: PawPrint,
    iconLabel: "PawPal",
    title: "A website that connects pet owners to available groomers.",
    description:
      "I built the frontend of PawPal during my internship with Digicoast Ghana, wiring the UI to a Django REST backend with JWT authentication.",
    meta: "Frontend developer, 2026",
    stack: ["React", "TypeScript", "Vite"],
    accent: "#f59e0b",
    cover: "web",
    tagline: "Groomers near you",
    image: "/projects/pawpal.webp",
    imageAlt:
      "PawPal GH home page: The premium care your furry friend deserves",
    imageRatio: 1888 / 872,
    repo: `${GITHUB}/PawPal_frontend`,
  },
  {
    id: "togethere",
    icon: CarFront,
    iconLabel: "Togethere",
    title: "Linking car owners on a journey to travellers going the same way.",
    description:
      "Drivers post upcoming trips with open seats, and travellers heading the same route find them on a live map, request a seat and chat before the ride. Built to ease the crush at transport stations in Ghana.",
    meta: "Mobile app developer, 2026",
    stack: ["React Native", "Expo", "NativeWind"],
    accent: "#c0392b",
    cover: "mobile",
    tagline: "Ride together",
    image: "/projects/togethere.webp",
    imageAlt:
      "Togethere app screens: log in, map of nearby drivers, explore rides and ride history",
    imageRatio: 2100 / 1200,
    repo: `${GITHUB}/togethere`,
  },
  {
    id: "graphic-design",
    icon: Palette,
    iconLabel: "Graphic design",
    title: "A gallery of my graphic designs.",
    description:
      "A collection of my graphic design work made in Photoshop, Illustrator and Figma. Click the card to browse the full folder.",
    meta: "Graphic designer",
    stack: ["Photoshop", "Illustrator", "Figma"],
    accent: "#7c3aed",
    cover: "gallery",
    tagline: "Kingsford's Designs",
    link: {
      href: "https://drive.google.com/drive/folders/1JV8WA5B1ui312-G0uqhs1ZQsmE3qaKzz",
      label: "View designs",
    },
  },
  {
    id: "smart-energy",
    icon: Zap,
    iconLabel: "Smart Energy Monitor",
    title: "A dashboard for an ESP32 smart energy monitor.",
    description:
      "A full-stack web app that collects readings from an ESP32-based energy monitor and shows power usage over time.",
    meta: "Hardware + web project, 2026",
    stack: ["TypeScript", "ESP32", "IoT"],
    accent: "#eab308",
    cover: "web",
    tagline: "Watch every watt",
    repo: `${GITHUB}/smart-energy-monitor`,
  },
  {
    id: "student-performance",
    icon: ChartLine,
    iconLabel: "Student Performance Predictor",
    title: "Predicting student performance with linear regression.",
    description:
      "A machine learning model trained on a student performance dataset to predict results from study habits and prior scores.",
    meta: "Machine learning, 2026",
    stack: ["Python", "scikit-learn", "pandas"],
    accent: "#14b8a6",
    cover: "terminal",
    tagline: "python predictor.py",
    repo: `${GITHUB}/student-performance-predictor`,
  },
  {
    id: "netflix-clone",
    icon: Clapperboard,
    iconLabel: "Netflix clone",
    title: "A streaming UI clone built to practise React.",
    description:
      "A recreation of a streaming service home page with rows of titles and a hero banner, built with React and TypeScript.",
    meta: "Practice project, 2026",
    stack: ["React", "TypeScript", "Vite"],
    accent: "#e50914",
    cover: "web",
    tagline: "Now streaming",
    live: "https://netflix-clone-rose-alpha-60.vercel.app",
    repo: `${GITHUB}/netflix-clone`,
  },
  {
    id: "telegram-bot",
    icon: Bot,
    iconLabel: "Telegram bot",
    title: "A simple Telegram bot written in Python.",
    description:
      "A chat bot that responds to commands on Telegram, my first step into working with bot APIs.",
    meta: "Python project, 2026",
    stack: ["Python", "Telegram API"],
    accent: "#229ed9",
    cover: "terminal",
    tagline: "python bot.py",
    repo: `${GITHUB}/telegram-bot`,
  },
  {
    id: "todo",
    icon: ListTodo,
    iconLabel: "Todo app",
    title: "A clean to-do list app.",
    description:
      "A React and TypeScript to-do app for adding, completing and clearing tasks.",
    meta: "Practice project, 2026",
    stack: ["React", "TypeScript", "Vite"],
    accent: "#ec4899",
    cover: "web",
    tagline: "Get things done",
    repo: `${GITHUB}/todo_frontend`,
  },
  {
    id: "guessing-game",
    icon: Dices,
    iconLabel: "Guessing game",
    title: "A number guessing game in Python.",
    description:
      "A command-line game that picks a secret number and gives hints until you guess it.",
    meta: "Python project, 2026",
    stack: ["Python"],
    accent: "#f97316",
    cover: "terminal",
    tagline: "python guess.py",
    repo: `${GITHUB}/guessing-game`,
  },
];

// Projects with real screenshots first, then the design gallery, then
// generated covers. Array.prototype.sort is stable, so order within each
// group is kept.
const rank = (p: Project): number => (p.image ? 2 : p.link ? 1 : 0);
const ORDERED_PROJECTS = [...PROJECTS].sort((a, b) => rank(b) - rank(a));

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible
    ? ORDERED_PROJECTS.slice(0, 8)
    : ORDERED_PROJECTS;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pb-10 text-center sm:pb-14">
            <h2 className="text-foreground font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight md:text-[3rem] lg:text-[3.5rem]">
              My projects
            </h2>
            <p className="text-foreground/65 max-w-[33ch] text-[18px] leading-[1.45] tracking-tight sm:text-[20px]">
              From playful experiments to thoughtful systems, a look at the work
              I&rsquo;m proud to have shipped.
            </p>
          </FadeIn>
        ) : null}

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 md:gap-7">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3 sm:mt-16">
          {viewMoreVisible ? (
            <Link
              href="/projects"
              className="border-foreground/8 focus-ring group bg-background text-foreground hover:bg-foreground/5 inline-flex cursor-pointer items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors"
            >
              View all projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ) : (
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="border-foreground/8 focus-ring bg-background text-foreground hover:bg-foreground/5 inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors"
            >
              <SiGithub className="h-4 w-4" aria-hidden="true" />
              More on GitHub
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  const primaryHref = project.link?.href ?? project.live ?? project.repo;

  return (
    <FadeIn delay={Math.min(index * 0.06, 0.3)} className="h-full">
      <article className="project-card border-foreground/8 bg-background relative flex flex-col gap-4 rounded-3xl border p-3 sm:p-3.5">
        <header className="flex items-center gap-2.5 px-1 pt-2">
          <span className="border-foreground/10 bg-background inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border">
            <Icon className="text-foreground h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="text-foreground text-sm font-medium tracking-tight">
            {project.iconLabel}
          </span>
          {project.live ? (
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live
            </span>
          ) : null}
        </header>

        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.iconLabel}`}
          className="focus-ring project-card__image ring-foreground/5 bg-foreground/5 relative block w-full overflow-hidden rounded-2xl ring-1"
          style={{
            aspectRatio: project.image
              ? (project.imageRatio ?? 16 / 10)
              : 16 / 10,
          }}
        >
          <div className="project-card__image-inner absolute inset-0">
            {project.image ? (
              <Image
                src={project.image}
                alt={project.imageAlt ?? project.iconLabel}
                fill
                sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
                className="object-cover object-top"
                priority={index < 2}
              />
            ) : (
              <ProjectCover project={project} />
            )}
          </div>
        </a>

        <div className="flex flex-col gap-2.5 px-1 pb-1">
          <h3 className="text-foreground text-[20px] leading-[1.2] font-medium tracking-tight sm:text-[22px]">
            {project.title}
          </h3>
          <p className="text-foreground/65 text-[14px] leading-normal tracking-tight sm:text-[15px]">
            {project.description}
          </p>
          <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Tech stack">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="border-foreground/8 text-foreground/70 rounded-md border px-2 py-0.5 text-[11px] tracking-tight"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <footer className="flex flex-wrap items-center gap-x-4 gap-y-2 px-1 pb-2">
          <p className="text-foreground/50 mr-auto text-[12px] tracking-tight">
            {project.meta}
          </p>
          {project.link ? (
            <a
              href={project.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring group text-foreground inline-flex items-center gap-1 rounded text-[13px] font-medium after:absolute after:inset-0 after:rounded-3xl hover:underline"
            >
              {project.link.label}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ) : null}
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring group text-foreground inline-flex items-center gap-1 rounded text-[13px] font-medium hover:underline"
            >
              Visit site
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ) : null}
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring text-foreground/70 hover:text-foreground inline-flex items-center gap-1.5 rounded text-[13px] font-medium hover:underline"
            >
              <SiGithub className="h-3.5 w-3.5" aria-hidden="true" />
              Code
            </a>
          ) : null}
        </footer>
      </article>
    </FadeIn>
  );
}

/**
 * A generated cover so every project has artwork without stock imagery.
 * Drop a screenshot in /public/projects and set `image` to replace it.
 */
function ProjectCover({ project }: { project: Project }): ReactNode {
  const Icon = project.icon;
  const style = {
    "--accent": project.accent,
    background: `radial-gradient(120% 90% at 0% 0%, color-mix(in oklab, ${project.accent} 38%, transparent) 0%, transparent 60%), radial-gradient(90% 80% at 100% 100%, color-mix(in oklab, ${project.accent} 26%, transparent) 0%, transparent 65%)`,
  } as CSSProperties;

  return (
    <div
      className="absolute inset-0 flex items-end justify-center overflow-hidden"
      style={style}
      aria-hidden="true"
    >
      {project.cover === "gallery" ? (
        <div className="relative grid h-[78%] w-[84%] grid-cols-3 grid-rows-2 gap-3 self-center">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`border-foreground/8 rounded-xl border shadow-md ${i === 0 ? "row-span-2" : ""}`}
              style={{
                background:
                  i === 0
                    ? `linear-gradient(160deg, ${project.accent}, color-mix(in oklab, ${project.accent} 45%, #f97316))`
                    : i === 3
                      ? "#0a0a0a"
                      : `color-mix(in oklab, ${project.accent} ${18 + i * 12}%, white)`,
              }}
            />
          ))}
          <div className="bg-background absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full px-4 py-2 shadow-lg">
            <Icon className="h-4 w-4" />
            <span className="font-serif text-[clamp(13px,1.8vw,17px)] whitespace-nowrap">
              {project.tagline}
            </span>
          </div>
        </div>
      ) : project.cover === "mobile" ? (
        <div className="border-foreground/10 bg-background relative mb-[-18%] flex aspect-[9/19] w-[34%] flex-col gap-2 rounded-[1.6rem] border p-3 shadow-xl">
          <div className="bg-foreground/15 mx-auto h-1.5 w-10 rounded-full" />
          <span
            className="mt-2 inline-flex h-8 w-8 items-center justify-center rounded-xl"
            style={{ background: project.accent }}
          >
            <Icon className="h-4 w-4 text-white" />
          </span>
          <p className="text-foreground font-serif text-[clamp(14px,2.2vw,20px)] leading-tight">
            {project.tagline}
          </p>
          <div className="bg-foreground/10 mt-1 h-2 w-4/5 rounded-full" />
          <div className="bg-foreground/10 h-2 w-3/5 rounded-full" />
          <div
            className="mt-auto mb-[18%] h-8 rounded-xl"
            style={{ background: project.accent }}
          />
        </div>
      ) : project.cover === "terminal" ? (
        <div className="border-foreground/10 relative mb-[-6%] max-h-[88%] w-[78%] overflow-hidden rounded-t-xl border bg-[#0d0d0d] shadow-xl">
          <div className="flex gap-1.5 border-b border-white/10 px-3 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <div className="flex flex-col gap-2 px-4 pt-4 pb-[24%] font-mono text-[clamp(11px,1.6vw,14px)] text-white/80">
            <p>
              <span style={{ color: project.accent }}>$</span> {project.tagline}
            </p>
            <p className="text-white/50">{project.iconLabel}</p>
            <p className="flex items-center gap-2">
              <Icon className="h-4 w-4" />
              <span style={{ color: project.accent }}>ready</span>
              <span className="inline-block h-4 w-2 animate-pulse bg-white/70" />
            </p>
          </div>
        </div>
      ) : (
        <div className="border-foreground/10 bg-background relative mb-[-6%] max-h-[88%] w-[84%] overflow-hidden rounded-t-xl border shadow-xl">
          <div className="border-foreground/8 flex items-center gap-1.5 border-b px-3 py-2.5">
            <span className="bg-foreground/15 h-2.5 w-2.5 rounded-full" />
            <span className="bg-foreground/15 h-2.5 w-2.5 rounded-full" />
            <span className="bg-foreground/15 h-2.5 w-2.5 rounded-full" />
            <span className="bg-foreground/5 text-foreground/40 ml-3 h-4 min-w-0 flex-1 truncate rounded-md px-2 text-[10px] leading-4 whitespace-nowrap">
              {project.live
                ? project.live.replace(/^https?:\/\//, "")
                : `github.com/kngxfrd/${project.repo?.split("/").pop() ?? ""}`}
            </span>
          </div>
          <div className="flex items-start gap-4 px-4 pt-4 pb-[12%] sm:px-5 sm:pt-5">
            <div className="flex flex-1 flex-col gap-2.5">
              <span
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl"
                style={{ background: project.accent }}
              >
                <Icon className="h-4.5 w-4.5 text-white" />
              </span>
              <p className="text-foreground font-serif text-[clamp(18px,3vw,28px)] leading-[1.05] tracking-tight">
                {project.tagline}
              </p>
              <div className="bg-foreground/10 h-2 w-4/5 rounded-full" />
              <div className="bg-foreground/10 h-2 w-3/5 rounded-full" />
              <div
                className="mt-1 h-6 w-24 rounded-lg"
                style={{ background: project.accent }}
              />
            </div>
            <div
              className="hidden aspect-square w-[34%] rounded-2xl sm:block"
              style={{
                background: `linear-gradient(135deg, ${project.accent}, color-mix(in oklab, ${project.accent} 40%, white))`,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
