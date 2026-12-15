import { ICVData } from "@/types/ICVData";
import { IEducation } from "@/types/IEducation";
import { IExperience } from "@/types/IExperience";
import { normalizeUrl } from "./normalizeUrl";

export interface ContactItem {
  text: string;
  href?: string;
}

export const getContacts = ({ personalInfo: p }: ICVData): ContactItem[] =>
  [
    p.email && { text: p.email, href: `mailto:${p.email}` },
    p.phone && { text: p.phone, href: `tel:${p.phone.replace(/[^\d+]/g, "")}` },
    p.location && { text: p.location }
  ].filter(Boolean) as ContactItem[];

export const getLinks = ({ links }: ICVData): ContactItem[] =>
  links.filter(l => l.url.trim()).map(l => ({ text: l.label || l.url, href: normalizeUrl(l.url) }));

export const getCertificates = ({ certificates }: ICVData) =>
  certificates
    .filter(c => c.name.trim())
    .map(c => ({
      id: c.id,
      name: c.name,
      meta: [c.issuer, c.year].filter(Boolean).join(", "),
      href: c.url.trim() ? normalizeUrl(c.url) : undefined
    }));

export const getProjects = ({ projects }: ICVData) =>
  projects
    .filter(p => p.name.trim())
    .map(p => ({
      id: p.id,
      name: p.name,
      description: p.description,
      href: p.url.trim() ? normalizeUrl(p.url) : undefined
    }));

export const experienceDates = (e: IExperience) =>
  `${[e.startMonth, e.startYear].filter(Boolean).join(" ")} - ${
    e.current ? "Present" : [e.endMonth, e.endYear].filter(Boolean).join(" ")
  }`;

export const educationTitle = (e: IEducation) => [e.degree, e.field].filter(Boolean).join(" in ");

export const educationDates = (e: IEducation) =>
  [e.startYear, e.endYear].filter(Boolean).join(" - ");
