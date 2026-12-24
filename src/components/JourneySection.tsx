import {
  Briefcase,
  Check,
  CircuitBoard,
  Code2,
  GraduationCap,
  MapPin,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

interface ExperienceTrack {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  accent: string;
  items: string[];
}

const EXPERIENCE_TRACKS: ExperienceTrack[] = [
  {
    id: 'web-developer',
    title: 'Web Developer',
    subtitle: 'Project-Based Experience',
    icon: Code2,
    accent: 'from-blue-500/20 via-blue-500/5 to-transparent',
    items: [
      'Responsive website development',
      'HTML, CSS and JavaScript',
      'Portfolio and landing page development',
      'Modern UI/UX implementation',
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    subtitle: 'Learning & Projects',
    icon: Workflow,
    accent: 'from-indigo-500/20 via-purple-500/10 to-transparent',
    items: [
      'AI-powered workflow automation',
      'n8n automation',
      'Chatbot development',
      'Business process automation',
    ],
  },
  {
    id: 'pcb-designing',
    title: 'PCB Designing',
    subtitle: 'Learning & Projects',
    icon: CircuitBoard,
    accent: 'from-purple-500/20 via-blue-500/5 to-transparent',
    items: [
      'Circuit designing',
      'Schematic designing',
      'PCB layout designing',
      'Electronics simulation',
    ],
  },
];

export function JourneySection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="journey"
      ref={ref}
      className="border-b border-white/[0.07] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Education */}
        <div className={`reveal-base ${visible ? 'reveal-visible' : ''}`}>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Education
              </h2>
            </div>
          </div>

          <article className="group relative mt-8 overflow-hidden rounded-2xl p-[1px] bg-gradient-to-br from-blue-500/45 via-indigo-400/20 to-purple-500/45 transition-all duration-300 hover:from-blue-500/75 hover:via-indigo-400/40 hover:to-purple-500/75 hover:shadow-[0_0_36px_rgba(99,102,241,0.18)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-purple-600/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-60"
            />
            <div className="relative rounded-[15px] bg-[#0a0a0f] p-6 sm:p-8 lg:p-9">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium">
                    <span className="text-blue-300">Status: Currently Studying</span>
                    <span className="text-zinc-600" aria-hidden="true">
                      &middot;
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-zinc-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-purple-300/80" aria-hidden="true" />
                      Taxila, Pakistan
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-white">
                    Bachelor of Science in Computer Engineering
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-zinc-300">
                    University of Engineering and Technology (UET), Taxila, Pakistan.
                  </p>
                  <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-zinc-400">
                    A Computer Engineering student passionate about software development, artificial intelligence, automation, electronics and PCB designing.
                  </p>
                </div>

                <div className="hidden md:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-300 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Experience */}
        <div className="mt-16 sm:mt-20">
          <div
            className={`flex items-center gap-3 reveal-base ${
              visible ? 'reveal-visible' : ''
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-300 ring-1 ring-purple-400/20">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Experience
              </h2>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {EXPERIENCE_TRACKS.map((track, idx) => {
              const Icon = track.icon;
              return (
                <article
                  key={track.id}
                  style={{ transitionDelay: `${160 + idx * 90}ms` }}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0a0a0f] transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-[0_12px_36px_rgba(99,102,241,0.16)] reveal-base ${
                    visible ? 'reveal-visible' : ''
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${track.accent} opacity-70 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  <div className="relative flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.05] text-blue-300 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-blue-500/15 group-hover:text-white group-hover:ring-blue-400/30">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <p className="mt-5 text-xs font-medium text-purple-300/90">
                      {track.subtitle}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight text-white">
                      {track.title}
                    </h3>

                    <ul className="mt-5 space-y-3 border-t border-white/[0.07] pt-5">
                      {track.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
