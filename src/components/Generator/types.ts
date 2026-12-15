import { Dispatch, SetStateAction } from "react";
import { ICVData } from "@/types/ICVData";

export interface SectionProps {
  cvData: ICVData;
  setCVData: Dispatch<SetStateAction<ICVData>>;
}
