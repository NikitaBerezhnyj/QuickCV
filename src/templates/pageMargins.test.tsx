import { describe, expect, it } from "vitest";
import { renderToBuffer } from "@react-pdf/renderer";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import type { TextItem } from "pdfjs-dist/types/src/display/api";
import { ICVData } from "@/types/ICVData";
import { registerFonts } from "./fonts";
import { TEMPLATES } from "./index";

const PAGE_WIDTH = 595.28;
const RIGHT_MARGIN: Record<string, number> = { Classic: 46, Modern: 30, Minimal: 40 };
const LONG_URL = `example.com/${"very-long-path-segment-".repeat(6)}end`;

const data: ICVData = {
  selectedTemplate: "Classic",
  personalInfo: {
    name: "Олександр-Максиміліан Всеволодович Петренко-Кучеренко-Шевченківський",
    position: "Senior Principal Software Engineering Manager and Architect",
    email: `${"very.long.email.address.".repeat(4)}name@${"subdomain.".repeat(4)}example.com`,
    phone: "+380 50 123 4567",
    location: "Київ",
    description: "Розробник з досвідом. ".repeat(40) + LONG_URL
  },
  skills: {
    hard: "TypeScript, React, Node.js, ".repeat(20) + LONG_URL,
    soft: "Communication ".repeat(30)
  },
  experiences: Array.from({ length: 4 }, (_, i) => ({
    id: String(i),
    company: `Company with a rather long name number ${i}`,
    position: `Principal Senior Staff Software Engineer ${i}`,
    startMonth: "January",
    startYear: "2020",
    endMonth: "May",
    endYear: "2021",
    current: false,
    description: "Built and maintained services. ".repeat(20) + LONG_URL
  })),
  educations: [
    {
      id: "e1",
      school: "National Technical University of Ukraine Kyiv Polytechnic Institute",
      degree: "Bachelor's Degree",
      field: "Computer Science and Software Engineering",
      startYear: "2015",
      endYear: "2019"
    }
  ],
  languages: [{ id: "l1", name: "English", level: "B2" }],
  projects: [],
  certificates: [],
  links: Array.from({ length: 4 }, (_, i) => ({
    id: String(i),
    label: `Profile ${i}`,
    url: LONG_URL + i
  })),
  photo: null,
  showPhoto: false
};

describe.each(Object.keys(TEMPLATES))("%s page margins", name => {
  it("keeps every text item inside the right margin", async () => {
    registerFonts("public/fonts");
    const Template = TEMPLATES[name];
    const buffer = await renderToBuffer(<Template cvData={{ ...data, selectedTemplate: name }} />);
    const pdf = await getDocument({ data: new Uint8Array(buffer) }).promise;

    for (let n = 1; n <= pdf.numPages; n++) {
      const items = (await (await pdf.getPage(n)).getTextContent()).items.filter(
        (item): item is TextItem => "str" in item && item.str.trim() !== ""
      );
      expect(items.length).toBeGreaterThan(0);
      for (const item of items) {
        expect(item.transform[4] + item.width, item.str).toBeLessThanOrEqual(
          PAGE_WIDTH - RIGHT_MARGIN[name] + 0.5
        );
      }
    }
  });
});
