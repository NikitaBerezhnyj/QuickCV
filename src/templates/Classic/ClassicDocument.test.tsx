import { describe, expect, it } from "vitest";
import { renderToBuffer } from "@react-pdf/renderer";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { ICVData } from "@/types/ICVData";
import { registerFonts } from "../fonts";
import { ClassicDocument } from "./ClassicDocument";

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
