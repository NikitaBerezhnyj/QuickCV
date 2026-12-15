import { describe, expect, it } from "vitest";
import { renderToBuffer } from "@react-pdf/renderer";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import type { TextItem } from "pdfjs-dist/types/src/display/api";
import { ICVData } from "@/types/ICVData";
import { registerFonts } from "../fonts";
import { countPages } from "../pageCount";
import { ModernDocument } from "./ModernDocument";

const data: ICVData = {
  selectedTemplate: "Modern",
  personalInfo: {
    name: "Іван Петренко",
    position: "Software Engineer",
    email: "ivan@example.com",
    phone: "+380 50 123 4567",
    location: "Київ",
    description: "Розробник з досвідом. ".repeat(6)
  },
  skills: { hard: "TypeScript, React, Node.js", soft: "Communication" },
  experiences: Array.from({ length: 4 }, (_, i) => ({
    id: String(i),
    company: `Firm ${i}`,
    position: `Role ${i}`,
    startMonth: "January",
    startYear: "2020",
    endMonth: "May",
    endYear: "2021",
    current: false,
    description: "Built and maintained services. ".repeat(6)
  })),
  educations: [
    {
      id: "e1",
      school: "KPI",
      degree: "Bachelor's Degree",
      field: "Computer Science",
      startYear: "2015",
      endYear: "2019"
    }
  ],
  languages: [{ id: "l1", name: "English", level: "B2" }],
  links: [{ id: "1", label: "GitHub", url: "github.com/ivan" }],
  projects: [],
  certificates: [],
  photo: null,
  showPhoto: false
};

describe("ModernDocument", () => {
  it("renders a typical CV on one page with text and link annotations", async () => {
    registerFonts("public/fonts");
    const buffer = await renderToBuffer(<ModernDocument cvData={data} />);
    expect(countPages(buffer)).toBe(1);

    const pdf = await getDocument({ data: new Uint8Array(buffer) }).promise;
    const page = await pdf.getPage(1);
    const text = (await page.getTextContent()).items
      .map(item => ("str" in item ? item.str : ""))
      .join(" ");
    const annotations = await page.getAnnotations();

    expect(text).toContain("Іван Петренко");
    expect(text).toContain("Firm 3");
    expect(annotations.map(a => a.url)).toEqual(
      expect.arrayContaining(["https://github.com/ivan", "mailto:ivan@example.com"])
    );
  });

  it("keeps main column text out of the sidebar with long names and link lists", async () => {
    registerFonts("public/fonts");
    const longData: ICVData = {
      ...data,
      personalInfo: {
        ...data.personalInfo,
        name: "Олександр-Максиміліан Всеволодович Петренко-Кучеренко-Шевченківський",
        position: "Senior Principal Software Engineering Manager and Architect"
      },
      links: Array.from({ length: 12 }, (_, i) => ({
        id: String(i),
        label: `Profile number ${i} with a long label`,
        url: `example.com/${"very-long-path-segment-".repeat(4)}${i}`
      }))
    };
    const buffer = await renderToBuffer(<ModernDocument cvData={longData} />);
    const pdf = await getDocument({ data: new Uint8Array(buffer) }).promise;

    for (let n = 1; n <= pdf.numPages; n++) {
      const items = (await (await pdf.getPage(n)).getTextContent()).items.filter(
        (item): item is TextItem => "str" in item && item.str.trim() !== ""
      );
      const main = items.filter(i => i.str.includes("Петренко") || i.str.includes("Firm"));
      expect(main.length).toBeGreaterThan(0);
      for (const item of main) expect(item.transform[4]).toBeGreaterThanOrEqual(186);
      const sidebar = items.filter(i => i.str.includes("Profile number"));
      for (const item of sidebar) expect(item.transform[4] + item.width).toBeLessThanOrEqual(186);
    }
  });
});

describe("ModernDocument projects", () => {
  it("renders a project name as selectable text with a link annotation", async () => {
    registerFonts("public/fonts");
    const cv: ICVData = {
      ...data,
      projects: [
        { id: "p1", name: "QuickCV", description: "CV builder", url: "example.com/quickcv" }
      ]
    };
    const buffer = await renderToBuffer(<ModernDocument cvData={cv} />);
    const page = await (await getDocument({ data: new Uint8Array(buffer) }).promise).getPage(1);
    const text = (await page.getTextContent()).items
      .map(item => ("str" in item ? item.str : ""))
      .join(" ");

    expect(text).toContain("QuickCV");
    expect(text).toContain("CV builder");
    expect((await page.getAnnotations()).map(a => a.url)).toContain("https://example.com/quickcv");
  });
});
