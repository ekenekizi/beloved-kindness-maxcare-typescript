import { ArrowDown, Eye, HeartHandshake } from "lucide-react";

import Reveal from "./MissionReveal";
import SectionLabel from "@/components/ui/SectionLabel";
import type { MissionContent } from "../data/mission-content";
import PushPin from "./PushPin";
import styles from "./PaperCard.module.css";

type VisionMissionSectionProps = Pick<MissionContent, "vision" | "mission">;

export default function VisionMissionSection({
  vision,
  mission,
}: VisionMissionSectionProps) {
  const statements = [
    {
      title: "Our Vision",
      text: vision,
      icon: Eye,
      paper: "bg-[#E7EEFF]",
      iconColor: "text-primary border-primary/20",
      pin: "#1F5FFF",
    },
    {
      title: "Our Mission",
      text: mission,
      icon: HeartHandshake,
      paper: "bg-[#FFF3CB]",
      iconColor: "text-[#967000] border-[#967000]/20",
      pin: "#E9B600",
    },
  ];

  return (
    <section
      aria-labelledby="purpose-heading"
      className="overflow-hidden pt-28 pb-12 sm:pb-16"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="text-center">
          <Reveal>
            <SectionLabel align="center">Our vision &amp; mission</SectionLabel>
          </Reveal>
          <Reveal delay={0.09}>
            <h1
              id="purpose-heading"
              className="mt-6 font-serif text-[clamp(1.7rem,6.7vw,3.75rem)] leading-[1.05] font-black tracking-tight uppercase"
            >
              Guided by compassion.
              <span className="text-primary block">Driven by dignity.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="text-muted mx-auto mt-5 max-w-xl text-sm leading-[1.6] sm:leading-7 sm:text-base">
              The future we believe in. The purpose behind every act of kindness.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid min-w-0 gap-8 px-1 md:mt-14 md:grid-cols-2 md:gap-10">
          {statements.map((statement, index) => (
            <Reveal key={statement.title} delay={index * 0.1}>
              <article
                className={`${styles.card} relative h-full min-w-0 px-6 pt-16 pb-8 sm:px-8 sm:pb-10 ${statement.paper}`}
              >
                <PushPin color={statement.pin} />
                <div className="w-full min-w-0">
                  <span
                    className={`mb-5 flex size-11 items-center justify-center rounded-full border ${statement.iconColor}`}
                  >
                    <statement.icon
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={1.7}
                    />
                  </span>
                  <h2 className="font-serif text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
                    {statement.title}
                  </h2>
                  <p className="mt-4 text-base leading-[1.6] sm:leading-8 text-slate-700 lg:text-lg">
                    {statement.text}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-9 text-center sm:mt-12">
          <a
            href="#objectives"
            className="text-primary inline-flex min-h-11 items-center gap-2 border-b border-blue-100 text-sm focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Explore our objectives
            <ArrowDown aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
