import { IExperience } from "./IExperience";
import { IEducation } from "./IEducation";
import { ILanguage } from "./ILanguage";
import { ILink } from "./ILink";
import { ICertificate } from "./ICertificate";
import { IProject } from "./IProject";

export interface ICVData {
  selectedTemplate: string;
  personalInfo: {
    name: string;
    position: string;
    email: string;
    phone: string;
    location: string;
    description: string;
  };
  skills: {
    hard: string;
    soft: string;
  };
  experiences: IExperience[];
  educations: IEducation[];
  languages: ILanguage[];
  links: ILink[];
  projects: IProject[];
  certificates: ICertificate[];
  photo: string | null;
  showPhoto: boolean;
}
