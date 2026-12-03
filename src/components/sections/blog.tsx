"use client";

import { useRef } from "react";

import { Section } from "@/components/ui/section";
import { blogPosts } from "@/content/portfolio";
import { usePointerLight } from "@/hooks/use-pointer-light";

export function Blog() {
  const ref = useRef<HTMLUListElement>(null);
  usePointerLight(ref);

  return (
    <Section
      id="blog"
      title="Latest from the blog"
      intro="Short write-ups on store speed, headless builds and reading code before changing it."
    >
      <ul className="posts lit-area" ref={ref}>
        {blogPosts.map((p) => {
          const inner = (
            <>
              <span className="post-top">
                {p.sample ? <span className="sample-tag">Sample</span> : <span>{p.date}</span>}
                <span>{p.minutes} min read</span>
              </span>
              <strong>{p.title}</strong>
              <span className="post-summary">{p.summary}</span>
            </>
          );
          return (
            <li key={p.title}>
              {p.url ? (
                <a className="post" href={p.url}>
                  {inner}
                </a>
              ) : (
                <div className="post">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
