"use client";

import { useRef } from "react";

import { MoveDiagram } from "@/components/ui/move-diagram";
import { Section } from "@/components/ui/section";
import { services } from "@/content/portfolio";
import { usePointerLight } from "@/hooks/use-pointer-light";

/** Each card's move diagram plays its dots in as the section scrolls into view. */
export function Services() {
  const ref = useRef<HTMLUListElement>(null);
  usePointerLight(ref);

  return (
    <Section
      id="services"
      title="What I can do for you"
      intro="For a company hiring an engineer, or a business that needs a site or store built."
    >
      <ul className="services lit-area" ref={ref}>
        {services.map((s, i) => (
          <li key={s.title}>
            <span className="service-top">
              <MoveDiagram piece={s.piece} />
              <span className="service-num">0{i + 1}</span>
            </span>
            <p className="service-move">{s.move}</p>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
