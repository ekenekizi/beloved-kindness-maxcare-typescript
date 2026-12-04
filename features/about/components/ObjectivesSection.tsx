import Reveal from "./MissionReveal";
import { CircleCheck } from "lucide-react";

import SectionLabel from "@/components/ui/SectionLabel";

import type { MissionContent } from "../data/mission-content";
import PushPin from "./PushPin";
import styles from "./PaperCard.module.css";

const objectiveStyles = [
  {
    paper: "bg-[#FFF3CB]",
    heading: "text-[#967000]",
    pin: "#E9B600",
    placement: "lg:col-start-1 lg:row-start-2 lg:-mt-16",
  },
  {
    paper: "bg-[#ECDDFA]",
    heading: "text-[#8044AE]",
    pin: "#A72CC5",
    placement: "lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-start",
  },
  {
    paper: "bg-[#DEE7FF]",
    heading: "text-[#3657A5]",
    pin: "#244FD4",
    placement: "lg:col-start-1 lg:row-start-3",
  },
  {
    paper: "bg-[#E3F4D3]",
    heading: "text-[#527E2B]",
    pin: "#82B520",
    placement: "lg:col-start-2 lg:row-start-3 lg:-mt-28 lg:self-start",
  },
];

export default function ObjectivesSection({
  content,
}: {
  content: MissionContent;
}) {
  const objectives = content.objectives.map((objective, index) => ({
    ...objective,
    ...objectiveStyles[index],
    number: String(index + 1).padStart(2, "0"),
  }));
  return (
    <section
      id="objectives"
      aria-labelledby="objectives-heading"
      className="bg-background relative isolate scroll-mt-24 overflow-hidden py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(100, 130, 180, 0.16) 31px, rgba(100, 130, 180, 0.16) 32px)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-3 w-px bg-red-300/40 sm:left-6 lg:left-10"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:gap-14 lg:grid-cols-2 lg:gap-x-20 lg:gap-y-20">
          <Reveal
            className="min-w-0 pb-3 lg:col-start-1 lg:row-start-1 lg:pb-20"
          >
            <div className="mb-7">
              <SectionLabel>{content.label}</SectionLabel>
            </div>

            <h2 id="objectives-heading" className="font-serif text-4xl leading-[0.95] font-black tracking-tight text-slate-950 uppercase sm:text-5xl">
              {content.heading}
            </h2>

            <p className="mt-7 max-w-xl text-base leading-[1.6] sm:leading-8 text-slate-600 lg:text-lg">
              {content.description}
            </p>
          </Reveal>

          {objectives.map((objective, index) => (
            <Reveal
              key={objective.id}
              delay={(index % 2) * 0.08}
              className={`relative mx-auto w-full max-w-lg ${objective.placement}`}
            >
              <article
                className={`${styles.card} relative mx-auto w-full max-w-lg px-6 pt-16 pb-8 sm:px-8 ${objective.paper}`}
              >
                <PushPin color={objective.pin} />

                <div
                  className="h-full"
                >
                  <span
                    className={`mb-3 block text-xs font-bold tracking-[0.2em] ${objective.heading}`}
                  >
                    {objective.number}
                  </span>

                  <h3
                    className={`text-xl leading-tight font-bold sm:text-2xl ${objective.heading}`}
                  >
                    {objective.title}
                  </h3>

                  <ul className="mt-5 space-y-4">
                    {objective.points.map((point, index) => (
                      <li
                        key={objective.id + "-" + index}
                        className="flex items-start gap-3"
                      >
                        <CircleCheck
                          aria-hidden="true"
                          className={`mt-2 size-4 shrink-0 ${objective.heading}`}
                          strokeWidth={1.8}
                        />

                        <p className="text-sm leading-[1.6] sm:leading-7 text-slate-700 sm:text-[15px]">
                          {point}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
