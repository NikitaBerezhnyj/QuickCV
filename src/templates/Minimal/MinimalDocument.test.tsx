import { describe, expect, it } from "vitest";
import { renderToBuffer } from "@react-pdf/renderer";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { ICVData } from "@/types/ICVData";
import { registerFonts } from "../fonts";
import { countPages } from "../pageCount";
import { MinimalDocument } from "./MinimalDocument";

const data: ICVData = {
  selectedTemplate: "Minimal",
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
  photo: null,
  showPhoto: false
};

describe("MinimalDocument", () => {
  it("renders a typical CV on one page with text and link annotations", async () => {
    registerFonts("public/fonts");
    const buffer = await renderToBuffer(<MinimalDocument cvData={data} />);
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
});
