'use client';

import Image from 'next/image';
import { ReactNode, useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import Contact from './contact';
import Skills from './skills';
import {
  BackToTop,
  Counter,
  ScrollProgress,
  Spotlight,
  Typewriter,
} from './effects';

/* ================= DATA ================= */

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const SOCIALS = {
  github: 'https://github.com/Rahul-Ajay7',
  linkedin: 'https://linkedin.com/in/rahul-a-8b6849291',
  email: 'mailto:rahul2005arch@gmail.com',
};

const TYPED_ROLES = [
  'full-stack web apps',
  'deep learning models',
  'IoT prototypes',
  'clean user interfaces',
];

const STATS: { value: number; suffix?: string; label: string }[] = [
  { value: 4, suffix: '+', label: 'Projects Built' },
  { value: 20, suffix: '+', label: 'Technologies' },
  { value: 2, label: 'Leadership Roles' },
];

const EDUCATION = [
  {
    title: 'College of Engineering Trivandrum (CET)',
    subtitle: 'B.Tech in Computer Science and Engineering',
    time: '2023 – Present',
  },
  {
    title: 'St. Antony’s Public School (CBSE)',
    subtitle: 'Class XII – 95% (2023)',
    time: '2021 – 2023',
    meta: 'Class X – 94.60% (2021)',
  },
];

const EXPERIENCE = [
  {
    role: 'Deep Learning Intern',
    org: 'DiceMed',
    time: 'Aug 2025 – Present',
    points: [
      'Developed CNN-based medical image classification models',
      'Worked on oral cancer and neonatal jaundice detection',
      'Implemented and fine-tuned Vision Transformer (ViT) models',
      'Evaluated performance using accuracy, precision, recall, and confusion matrices',
    ],
  },
  {
    role: 'General Secretary',
    org: 'Build Club, CET',
    time: 'Jul 2025 – Present',
    points: [
      'Led IoT-focused technical club in collaboration with IEDC CET',
      'Organized workshops, ideathons, and project development sessions',
      'Mentored students in embedded systems and hardware–software integration',
    ],
  },
  {
    role: 'Technical Team Member',
    org: 'IEDC, CET',
    time: 'Jan 2025 – Present',
    points: [
      'Participated in ideathons and innovation programs',
      'Collaborated on startup-oriented technical ideas and prototypes',
    ],
  },
];

const PROJECTS = [
  {
    title: 'RECT – Social Site',
    tech: ['React', 'Firebase', 'Realtime Chat'],
    desc: 'A smart real-time chat system built with React and Firebase that enables secure global communication using encrypted user IDs.',
    link: 'https://github.com/Rahul-Ajay7/rect-social-site',
  },
  {
    title: 'StuProjectHub',
    tech: ['TypeScript', 'Web Technologies'],
    desc: 'Centralized student project management platform with structured listings and clean modular architecture.',
    link: 'https://github.com/Rahul-Ajay7/stuProjectHub',
  },
  {
    title: 'Personal Portfolio Website',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    desc: 'Responsive portfolio website designed to showcase projects, skills, and experience.',
    link: 'https://github.com/Rahul-Ajay7/My-portfolio',
  },
  {
    title: 'Hotel Management System',
    tech: ['JavaScript'],
    desc: 'Extended a real-world CRUD-based hotel management application with new features and fixes.',
    link: 'https://github.com/Rahul-Ajay7/hotel_management',
  },
];

/* ================= PAGE ================= */

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden text-white">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(168,85,247,0.16),transparent)]" />
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]" />

      <ScrollProgress />
      <Spotlight />
      <BackToTop />

      <Navbar />
      <Hero />
      <StatsStrip />

      <Section id="about" eyebrow="Who I am" title="About">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-5 leading-relaxed text-gray-400">
            <p>
              I&apos;m a Computer Science undergraduate at the College of
              Engineering Trivandrum who likes living on both sides of the
              stack — shipping polished web apps one week and training
              medical-imaging models the next.
            </p>
            <p>
              Right now I&apos;m a Deep Learning Intern at DiceMed, working on
              CNNs and Vision Transformers for oral cancer and neonatal
              jaundice detection. On campus, I lead the Build Club as General
              Secretary, mentoring students in embedded systems and IoT.
            </p>
            <p>
              I care about clean architecture, readable code, and software
              that actually solves a problem for someone.
            </p>
          </div>
          <TerminalCard />
        </div>
      </Section>

      <Section id="education" eyebrow="Background" title="Education">
        <div className="space-y-10 border-l border-white/10 pl-8">
          {EDUCATION.map((item) => (
            <TimelineItem key={item.title} {...item} />
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="What I've done" title="Experience">
        <div className="space-y-12 border-l border-white/10 pl-8">
          {EXPERIENCE.map((item) => (
            <ExperienceItem key={item.role + item.org} {...item} />
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="What I've built" title="Projects">
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </Section>

      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}

/* ================= SECTIONS ================= */

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector(link.href)
    ).filter((el): el is Element => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#060609]/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="text-sm font-semibold tracking-[0.2em] text-white">
          RAHUL&nbsp;A
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors hover:text-white ${
                active === link.href ? 'text-purple-300' : 'text-gray-400'
              }`}
            >
              {link.label}
            </a>
          ))}
          <span className="h-4 w-px bg-white/15" />
          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-gray-400 transition-colors hover:text-white"
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a
            href={SOCIALS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-gray-400 transition-colors hover:text-white"
          >
            <LinkedInIcon className="h-5 w-5" />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="text-gray-300 md:hidden"
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-[#060609]/95 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm text-gray-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-5 pt-2">
              <a
                href={SOCIALS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-gray-400 hover:text-white"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href={SOCIALS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-400 hover:text-white"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="px-6 pb-20 pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.4fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-400/10 px-4 py-1.5 text-xs font-medium text-purple-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-400" />
            </span>
            Open to internships & collaborations
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight lg:text-6xl">
            Rahul <span className="text-purple-400">A</span>
          </h1>

          <p className="mt-5 text-xl text-gray-300 sm:text-2xl">
            I build <Typewriter words={TYPED_ROLES} />
          </p>

          <p className="mt-5 max-w-2xl leading-relaxed text-gray-400">
            Software developer and AI/ML enthusiast — turning ideas into
            reliable products across the web, deep learning, and embedded
            hardware.
          </p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-400">
            <span className="inline-flex items-center gap-2">
              <PinIcon className="h-4 w-4 text-purple-400" />
              Tirunelveli, Tamil Nadu, India
            </span>
            <a
              href={SOCIALS.email}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <MailIcon className="h-4 w-4 text-purple-400" />
              rahul2005arch@gmail.com
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition hover:bg-purple-400"
            >
              <DownloadIcon className="h-4 w-4" />
              Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-gray-200 transition hover:border-white/35 hover:text-white"
            >
              View Projects
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-5 rounded-full bg-purple-500/20 blur-2xl" />
            <Image
              src="/my-photo.jpg"
              alt="Portrait of Rahul A"
              width={280}
              height={280}
              priority
              className="relative rounded-full border-2 border-white/15 object-cover shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatsStrip() {
  return (
    <section className="border-y border-white/10 bg-white/[0.02] px-6 py-10">
      <div className="mx-auto grid max-w-6xl grid-cols-3 gap-8 text-center">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <p className="text-3xl font-bold text-white sm:text-4xl">
              <Counter to={stat.value} suffix={stat.suffix ?? ''} />
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-gray-500">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function TerminalCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b12] shadow-2xl">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-500/70" />
        <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
        <span className="h-3 w-3 rounded-full bg-green-500/70" />
        <span className="ml-3 text-xs text-gray-500">rahul@portfolio — zsh</span>
      </div>
      <div className="space-y-4 p-6 font-mono text-sm leading-relaxed">
        <TerminalLine cmd="whoami" out="Rahul A — CS undergrad @ CET Trivandrum" />
        <TerminalLine cmd="cat focus.txt" out="Full Stack · Deep Learning · Embedded & IoT" />
        <TerminalLine
          cmd="ls highlights/"
          out="dicemed-internship/  build-club-gensec/  iedc-cet/"
        />
        <div>
          <Prompt cmd="status" />
          <p className="mt-1 text-gray-400">
            Open to internships & collaborations
            <span className="caret-block" aria-hidden="true" />
          </p>
        </div>
      </div>
    </div>
  );
}

function Prompt({ cmd }: { cmd: string }) {
  return (
    <p>
      <span className="text-green-400">➜</span>{' '}
      <span className="text-purple-300">~</span>{' '}
      <span className="text-gray-200">{cmd}</span>
    </p>
  );
}

function TerminalLine({ cmd, out }: { cmd: string; out: string }) {
  return (
    <div>
      <Prompt cmd={cmd} />
      <p className="mt-1 text-gray-400">{out}</p>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-gray-500 sm:flex-row">
        <p>© {new Date().getFullYear()} Rahul A · Designed & built from scratch</p>
        <div className="flex items-center gap-5">
          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-white"
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a
            href={SOCIALS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-white"
          >
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a
            href={SOCIALS.email}
            aria-label="Email"
            className="transition-colors hover:text-white"
          >
            <MailIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ================= BUILDING BLOCKS ================= */

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400">
            {eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
        </Reveal>
        <div className="mt-12">
          <Reveal delay={0.1}>{children}</Reveal>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  title,
  subtitle,
  time,
  meta,
}: {
  title: string;
  subtitle: string;
  time: string;
  meta?: string;
}) {
  return (
    <div className="relative">
      <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full bg-purple-400 ring-4 ring-purple-400/20" />
      <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
        {time}
      </p>
      <h3 className="mt-1 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-1 text-gray-300">{subtitle}</p>
      {meta && <p className="mt-1 text-sm text-gray-500">{meta}</p>}
    </div>
  );
}

function ExperienceItem({
  role,
  org,
  time,
  points,
}: {
  role: string;
  org: string;
  time: string;
  points: string[];
}) {
  return (
    <div className="relative">
      <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full bg-purple-400 ring-4 ring-purple-400/20" />
      <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
        {time}
      </p>
      <h3 className="mt-1 text-lg font-semibold text-white">
        {role} <span className="text-gray-500">·</span>{' '}
        <span className="text-purple-400">{org}</span>
      </h3>
      <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-gray-400">
        {points.map((point) => (
          <li key={point} className="flex gap-2.5">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-purple-400/70" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({
  title,
  tech,
  desc,
  link,
}: {
  title: string;
  tech: string[];
  desc: string;
  link: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors duration-300 hover:border-purple-400/40 hover:bg-white/[0.05]"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <ExternalLinkIcon className="h-4 w-4 shrink-0 text-gray-500 transition-colors group-hover:text-purple-400" />
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">{desc}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-gray-300"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.a>
  );
}

/* ================= ICONS ================= */

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.34.96.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.18-1.49 3.14-1.18 3.14-1.18.63 1.58.23 2.75.12 3.04.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12v3.15c0 .31.21.67.8.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M12 21s-7-5.3-7-11a7 7 0 1 1 14 0c0 5.7-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M5 12h14m0 0-6-6m6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ExternalLinkIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M14 5h5v5M19 5l-9 9M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  );
}
