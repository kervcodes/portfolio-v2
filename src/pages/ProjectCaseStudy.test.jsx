import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { LazyMotion, domAnimation } from "motion/react";
import { existsSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { ProjectCaseStudy } from "@/pages/ProjectCaseStudy";
import { BookingProvider } from "@/components/BookingModal";
import { Learning } from "@/sections/Learning";
import { getProjectBySlug } from "@/data/projects";

const wrap = (ui, path = "/") =>
  render(
    <HelmetProvider>
      <LazyMotion features={domAnimation}>
        <BookingProvider>
          <MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>
        </BookingProvider>
      </LazyMotion>
    </HelmetProvider>
  );

// The navbar measures itself with ResizeObserver, which jsdom lacks.
vi.mock("@/layout/Navbar", () => ({ Navbar: () => null }));

vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });

describe("Compgentic case study", () => {
  it("is the third project card, with separate case-study and live links", () => {
    const { container } = wrap(<Learning />);
    const names = [...container.querySelectorAll("h3")].map((h) => h.textContent);
    expect(names).toEqual([
      "Property Bill Automation",
      "AI Digital Twin",
      "Compgentic",
      "Local Bank Statement Analyzer",
    ]);
    expect(screen.getByRole("link", { name: /visit live website/i })).toHaveAttribute(
      "href",
      "https://compgentic.com/"
    );
    expect(container.querySelector("a a")).toBeNull();
  });

  it("renders the headline and every tab", () => {
    wrap(
      <Routes>
        <Route path="/projects/:slug" element={<ProjectCaseStudy />} />
      </Routes>,
      "/projects/compgentic"
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Building a Reliable Customer Inquiry Workflow"
    );
    for (const name of ["Architecture", "Key decisions", "Build log", "Result"]) {
      fireEvent.click(screen.getByRole("tab", { name }));
      expect(screen.getByRole("tabpanel")).not.toHaveTextContent(/coming soon|in progress\./i);
    }
  });

  it("only references images that exist in public/", () => {
    const { gallery, tabs } = getProjectBySlug("compgentic");
    for (const { src, alt } of [...gallery, ...tabs.architecture.images]) {
      expect(existsSync(`public${src}`), src).toBe(true);
      expect(alt).toBeTruthy();
    }
  });
});
