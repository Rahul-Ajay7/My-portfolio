'use client';

import Image from 'next/image';
import Contact from './contact';
import Skills from './skills';
import { ReactNode } from 'react';

interface LinkProps {
  href: string;
  children: ReactNode;
}

interface SectionProps {
  title: string;
  children: ReactNode;
}

interface TimelineItemProps {
  title: string;
  subtitle: string;
  meta: string;
}

interface ExperienceItemProps {
  role: string;
  org: string;
  time: string;
  points: string[];
}

interface ProjectCardProps {
  title: string;
  tech: string;
  desc: string;
  link: string;
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-black to-black text-white overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="fixed top-0 z-50 w-full backdrop-blur-xl bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold tracking-wide">RAHUL A</h2>
          <div className="flex gap-6 text-sm">
            <NavLink href="https://github.com/Rahul-Ajay7">GitHub</NavLink>
            <NavLink href="https://linkedin.com/in/rahul-a-8b6849291">LinkedIn</NavLink>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-36 pb-28 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          {/* LEFT */}
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Rahul <span className="text-purple-400">A</span>
            </h1>

            <p className="mt-4 text-xl text-gray-300">
              Computer Science Undergraduate
            </p>

            <div className="mt-4 text-sm text-gray-400 space-y-1">
              <p>📍 Palayamkottai, Tirunelveli, Tamil Nadu</p>
              <p>📧 rahul2005arch@gmail.com · 📞 9488166444</p>
            </div>

            <p className="mt-8 text-gray-300 max-w-2xl leading-relaxed">
              Motivated and detail-oriented Software Developer with hands-on
              experience in Full Stack Development and Artificial Intelligence /
              Machine Learning through academic, internship, and personal
              projects. Strong adaptability, problem-solving mindset, and
              eagerness to learn modern development workflows.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <PrimaryButton href="/Resume%20Updated.pdf">
                Download Resume
              </PrimaryButton>
              <SecondaryButton href="#projects">
                View Projects
              </SecondaryButton>
            </div>

          </div>

          {/* RIGHT */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-purple-500/20 blur-xl" />
              <Image
                src="/my-photo.jpg"
                alt="Rahul A"
                width={260}
                height={260}
                className="relative rounded-full border-4 border-white/20 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <GlassSection title="Education">
        <TimelineItem
          title="College of Engineering Trivandrum (CET)"
          subtitle="B.Tech Computer Science and Engineering (2023 – Present)"
          meta="CGPA: 9.14 (up to S4)"
        />
        <TimelineItem
          title="St. Antony’s Public School (CBSE)"
          subtitle="Class XII – 95% (2023)"
          meta="Class X – 94.60% (2021)"
        />
      </GlassSection>

      {/* EXPERIENCE */}
      <GlassSection title="Experience">
        <ExperienceItem
          role="Deep Learning Intern"
          org="DiceMed"
          time="Aug 2025 – Present"
          points={[
            'Developed CNN-based medical image classification models',
            'Worked on oral cancer and neonatal jaundice detection',
            'Implemented and fine-tuned Vision Transformer (ViT) models',
            'Evaluated performance using accuracy, precision, recall, confusion matrices',
          ]}
        />

        <ExperienceItem
          role="General Secretary"
          org="Build Club, CET"
          time="Jul 2025 – Present"
          points={[
            'Led IoT-focused technical club in collaboration with IEDC CET',
            'Organized workshops, ideathons, and project development sessions',
            'Mentored students in embedded systems and hardware–software integration',
          ]}
        />

        <ExperienceItem
          role="Technical Team Member"
          org="IEDC, CET"
          time="Jan 2025 – Present"
          points={[
            'Participated in ideathons and innovation programs',
            'Collaborated on startup-oriented technical ideas and prototypes',
          ]}
        />
      </GlassSection>

      {/* PROJECTS */}
      <section id="projects" className="py-28 px-6">
        <h2 className="text-4xl font-bold text-center mb-16">Projects</h2>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          <ProjectCard
            title="RECT – Social Site"
            tech="React · Firebase · Realtime Chat"
            desc="A smart real-time chat system built with React and Firebase that enables secure global communication using encrypted user IDs."
            link="https://github.com/Rahul-Ajay7/rect-social-site.git"
          />

          <ProjectCard
            title="StuProjectHub"
            tech="TypeScript · Web Technologies"
            desc="Centralized student project management platform with structured listings and clean modular architecture."
            link="https://github.com/Rahul-Ajay7/stuProjectHub"
          />
          <ProjectCard
            title="Personal Portfolio Website"
            tech="TypeScript · Tailwind CSS"
            desc="Responsive portfolio website designed to showcase projects, skills, and experience."
            link="https://github.com/Rahul-Ajay7/My-portfolio"
          />
          <ProjectCard
            title="Hotel Management System"
            tech="JavaScript"
            desc="Extended a real-world CRUD-based hotel management application."
            link="https://github.com/Rahul-Ajay7/hotel_management"
          />
        </div>
      </section>

      <Skills />
      <Contact />

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Rahul A. All rights reserved.
      </footer>
    </main>
  );
}

/* ================= COMPONENTS ================= */

function NavLink({ href, children }: LinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      className="hover:text-purple-400 transition-colors"
    >
      {children}
    </a>
  );
}

function PrimaryButton({ href, children }: LinkProps) {
  return (
    <a
      href={href}
      className="px-7 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 font-medium shadow-lg hover:scale-105 transition"
    >
      {children}
    </a>
  );
}

function SecondaryButton({ href, children }: LinkProps) {
  return (
    <a
      href={href}
      className="px-7 py-3 rounded-xl border border-white/20 hover:border-white/40 transition"
    >
      {children}
    </a>
  );
}

function GlassSection({ title, children }: SectionProps) {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">{title}</h2>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-10 space-y-8">
          {children}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ title, subtitle, meta }: TimelineItemProps) {
  return (
    <div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-gray-300">{subtitle}</p>
      <p className="text-sm text-gray-400">{meta}</p>
    </div>
  );
}

function ExperienceItem({ role, org, time, points }: ExperienceItemProps) {
  return (
    <div>
      <h3 className="font-semibold text-lg">
        {role} — <span className="text-purple-400">{org}</span>
      </h3>
      <p className="text-sm text-gray-400">{time}</p>
      <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-300 text-sm">
        {points.map((p: string, i: number) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ title, tech, desc, link }: ProjectCardProps) {
  return (
    <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:-translate-y-2 transition">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-xs text-purple-400 mt-1">{tech}</p>
      <p className="text-sm text-gray-300 mt-4">{desc}</p>
      <a
        href={link}
        target="_blank"
        className="inline-block mt-6 text-sm text-green-400 hover:underline"
      >
        View on GitHub →
      </a>
    </div>
  );
}
