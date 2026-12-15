import { describe, expect, it } from "vitest";
import { renderToBuffer } from "@react-pdf/renderer";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { ICVData } from "@/types/ICVData";
import { registerFonts } from "../fonts";
import { ClassicDocument } from "./ClassicDocument";
import { countPages } from "../pageCount";

const data: ICVData = {
  selectedTemplate: "Classic",
  personalInfo: {
    name: "Іван Петренко",
    position: "Software Engineer",
    email: "ivan@example.com",
    phone: "+380 50 123 4567",
    location: "Київ",
    description: "Розробник з досвідом."
  },
  skills: { hard: "TypeScript, React", soft: "" },
  experiences: [],
  educations: [],
  languages: [],
  links: [{ id: "1", label: "GitHub", url: "github.com/ivan" }],
  projects: [],
  certificates: [],
  photo: null,
  showPhoto: false
};

describe("ClassicDocument", () => {
  it("produces a text PDF with Cyrillic and link annotations", async () => {
    registerFonts("public/fonts");
    const buffer = await renderToBuffer(<ClassicDocument cvData={data} />);

    const pdf = await getDocument({ data: new Uint8Array(buffer) }).promise;
    const page = await pdf.getPage(1);
    const text = (await page.getTextContent()).items
      .map(item => ("str" in item ? item.str : ""))
      .join(" ");
    const annotations = await page.getAnnotations();

    expect(text).toContain("Іван Петренко");
    expect(Buffer.from(buffer).toString("latin1")).toContain("/Link");
    expect(annotations.map(a => a.url)).toEqual(
      expect.arrayContaining(["https://github.com/ivan", "mailto:ivan@example.com"])
    );
  });
});

describe("ClassicDocument projects", () => {
  it("renders a project name as selectable text with a link annotation", async () => {
    registerFonts("public/fonts");
    const cv: ICVData = {
      ...data,
      projects: [
        { id: "p1", name: "QuickCV", description: "CV builder", url: "example.com/quickcv" }
      ]
    };
    const buffer = await renderToBuffer(<ClassicDocument cvData={cv} />);
    const page = await (await getDocument({ data: new Uint8Array(buffer) }).promise).getPage(1);
    const text = (await page.getTextContent()).items
      .map(item => ("str" in item ? item.str : ""))
      .join(" ");

    expect(text).toContain("QuickCV");
    expect(text).toContain("CV builder");
    expect((await page.getAnnotations()).map(a => a.url)).toContain("https://example.com/quickcv");
  });
});

describe("ClassicDocument certificates", () => {
  it("renders a certificate as selectable text with a link annotation", async () => {
    registerFonts("public/fonts");
    const cv: ICVData = {
      ...data,
      certificates: [
        { id: "c1", name: "Cloud Developer", issuer: "Acme", year: "2025", url: "example.com/cert" }
      ]
    };
    const buffer = await renderToBuffer(<ClassicDocument cvData={cv} />);
    const page = await (await getDocument({ data: new Uint8Array(buffer) }).promise).getPage(1);
    const text = (await page.getTextContent()).items
      .map(item => ("str" in item ? item.str : ""))
      .join(" ");

    expect(text).toContain("Cloud Developer");
    expect(text).toContain("Acme, 2025");
    expect((await page.getAnnotations()).map(a => a.url)).toContain("https://example.com/cert");
  });
});

describe("page count", () => {
  const pagesOf = async (cv: ICVData) => {
    registerFonts("public/fonts");
    return countPages(await renderToBuffer(<ClassicDocument cvData={cv} />));
  };

  it("counts one page for a short CV", async () => {
    expect(await pagesOf(data)).toBe(1);
  });

  it("counts several pages for a long CV and keeps entries whole", async () => {
    const experiences = Array.from({ length: 14 }, (_, i) => ({
      id: String(i),
      company: `Firm-${String(i).padStart(2, "0")}`,
      position: `Role-${String(i).padStart(2, "0")}`,
      startMonth: "January",
      startYear: "2020",
      endMonth: "May",
      endYear: "2021",
      current: false,
      description: "Built and maintained services. ".repeat(12)
    }));
    const long = { ...data, experiences };
    expect(await pagesOf(long)).toBeGreaterThan(1);

    const buffer = await renderToBuffer(<ClassicDocument cvData={long} />);
    const pdf = await getDocument({ data: new Uint8Array(buffer) }).promise;
    const pageTexts = await Promise.all(
      Array.from({ length: pdf.numPages }, async (_, i) => {
        const page = await pdf.getPage(i + 1);
        return (await page.getTextContent()).items
          .map(item => ("str" in item ? item.str : ""))
          .join(" ");
      })
    );
    experiences.forEach(e => {
      const holders = pageTexts.filter(t => t.includes(e.company));
      expect(holders).toHaveLength(1);
      expect(holders[0]).toContain(e.position);
    });
  });
});
