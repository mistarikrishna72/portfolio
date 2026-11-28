"use client";
import { MotionConfig } from "motion/react";
import { ArrowUpRight, Briefcase, ChevronDown, Code2, Globe, Hammer, Mail, MessageCircle,
  MessagesSquare, Palette, PenTool, Rocket, Wrench, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Story from "@/components/Story";
import ClickBubbles from "@/components/ClickBubbles";
import Preloader from "@/components/Preloader";
import Reveal3D from "@/components/Reveal3D";
import { faqs, me, projects, services, skills, steps } from "@/lib/data";
import HoverTilt from "@/components/HoverTilt";
const wrap = "mx-auto max-w-6xl px-6";
const heading = "mb-10 text-4xl font-black tracking-tighter md:text-6xl";
const box = "h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-white/40";
const initials = me.name.split(" ").filter(Boolean).map((w) => w[0]).join("");
const serviceIcons = [Globe, Zap, Wrench, Palette];
const stepIcons = [MessagesSquare, PenTool, Hammer, Rocket];


export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <Preloader initials={initials} />
        <Navbar />
        <ClickBubbles />
        <HoverTilt />
        <Story />
        <div className={`${wrap} relative space-y-32 py-24`}>
          <section id="about" className="grid scroll-mt-24 items-center gap-10 md:grid-cols-2">
            <Reveal3D>
              <h2 className={heading}>About me</h2>
              <p className="text-lg text-white/70">{me.about}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {skills.map((s) => (
                  <li key={s} className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm">
                    <Code2 size={14} className="text-violet-300" />{s}
                  </li>
                ))}
              </ul>
            </Reveal3D>
            <Reveal3D delay={0.15}>
              {me.photo ? (
                <img src={me.photo} alt={me.name} className="mx-auto aspect-square w-full max-w-sm rounded-3xl object-cover" />
              ) : (
                <div className="mx-auto grid aspect-square w-full max-w-sm place-items-center rounded-3xl border border-white/10">
                  <span className="glow text-7xl font-black">{initials}</span>
                </div>
              )}
            </Reveal3D>
          </section>

          <section id="services" className="scroll-mt-24">
            <h2 className={heading}>What I do</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {services.map((s, i) => {
                const Icon = serviceIcons[i % serviceIcons.length];
                return (
                  <Reveal3D key={s.title} delay={(i % 2) * 0.12}>
                    <div className={box}>
                      <Icon className="text-violet-300" size={30} />
                      <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                      <p className="mt-2 text-white/60">{s.text}</p>
                    </div>
                  </Reveal3D>
                );
              })}
            </div>
          </section>

          <section id="work" className="scroll-mt-24">
            <h2 className={heading}>Work</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {projects.map((p, i) => (
                <Reveal3D key={p.title} delay={i * 0.12}>
                  <article className={box}>
                    <p className="text-sm text-violet-300">{p.type}</p>
                    <h3 className="mt-10 text-xl font-bold">{p.title}</h3>
                    <p className="mt-2 text-white/60">{p.text}</p>
                    {p.link && <a href={p.link} className="mt-4 inline-flex items-center gap-1 underline">Open <ArrowUpRight size={16} /></a>}
                  </article>
                </Reveal3D>
              ))}
            </div>
          </section>

          <section>
            <h2 className={heading}>How I work</h2>
            <ol className="grid gap-4 md:grid-cols-4">
              {steps.map((s, i) => {
                const Icon = stepIcons[i % stepIcons.length];
                return (
                  <li key={s.title}>
                    <Reveal3D delay={i * 0.1} className="h-full">
                      <div className={box}>
                        <Icon className="text-cyan-300" />
                        <h3 className="mt-4 font-bold">{i + 1}. {s.title}</h3>
                        <p className="mt-2 text-sm text-white/60">{s.text}</p>
                      </div>
                    </Reveal3D>
                  </li>
                );
              })}
            </ol>
          </section>

          <section>
            <h2 className={heading}>Questions</h2>
            {faqs.map((f) => (
              <Reveal3D key={f.q}>
                <details className="border-b border-white/10 py-5">
                  <summary className="cursor-pointer font-semibold">{f.q}</summary>
                  <p className="mt-2 text-white/60">{f.a}</p>
                </details>
              </Reveal3D>
            ))}
          </section>

          <section id="contact" className="scroll-mt-24 text-center">
            <Reveal3D>
              <h2 className="glow text-5xl font-black tracking-tighter md:text-8xl">Let&apos;s talk.</h2>
              <a href={`https://wa.me/${me.phone}`} className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-black">
                <MessageCircle size={20} /> WhatsApp me
              </a>
              <div className="mt-8 flex justify-center gap-6 text-white/70">
                <a href={`mailto:${me.email}`} className="flex items-center gap-2"><Mail size={18} /> Email</a>
                <a href={me.github} className="flex items-center gap-2"><Code2 size={18} /> GitHub</a>
                <a href={me.linkedin} className="flex items-center gap-2"><Briefcase size={18} /> LinkedIn</a>
              </div>
            </Reveal3D>
          </section>
          <footer className="text-center text-sm text-white/40">© 2026 {me.name}</footer>
        </div>
      </main>
    </MotionConfig>
  );
}