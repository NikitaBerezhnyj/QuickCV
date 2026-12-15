import { IExperience } from "./IExperience";
import { IEducation } from "./IEducation";
import { ILanguage } from "./ILanguage";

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
  photo: string | null;
  showPhoto: boolean;
}
