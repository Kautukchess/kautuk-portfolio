import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PortfolioPage } from "@/components/portfolio-page";
import { sections } from "@/content/portfolio";

// Each section route: its page module, the title it sets, and the section it opens at.
const pages = {
  "/": () => import("@/app/(site)/page"),
  "/about": () => import("@/app/(site)/about/page"),
  "/approach": () => import("@/app/(site)/approach/page"),
  "/work": () => import("@/app/(site)/work/page"),
  "/blog": () => import("@/app/(site)/blog/page"),
  "/contact": () => import("@/app/(site)/contact/page"),
  "/board": () => import("@/app/board/page"),
};

describe("routes", () => {
  it.each(Object.entries(pages))("%s has a page and its own title", async (_, load) => {
    const mod = await load();
    expect(typeof mod.default).toBe("function");
    expect(String(mod.metadata.title)).toMatch(/Kautuk Jain/);
  });

  it("gives every page a different title", async () => {
    const titles = await Promise.all(
      Object.values(pages).map(async (load) => String((await load()).metadata.title)),
    );
    expect(new Set(titles).size).toBe(titles.length);
  });
});

describe("portfolio page", () => {
  it("renders every section in order", () => {
    const { container } = render(<PortfolioPage />);
    const ids = Array.from(container.querySelectorAll("main > section")).map((s) => s.id);
    expect(ids).toEqual(sections.map((s) => s.id));
  });

  it("names the person in the main heading", () => {
    render(<PortfolioPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Kautuk");
  });
});
