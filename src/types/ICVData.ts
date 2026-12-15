import { IExperience } from "./IExperience";
import { IEducation } from "./IEducation";
import { ILanguage } from "./ILanguage";
import { ILink } from "./ILink";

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
  photo: string | null;
  showPhoto: boolean;
}
