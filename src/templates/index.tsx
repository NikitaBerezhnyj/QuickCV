import { ComponentType } from "react";
import { ICVData } from "@/types/ICVData";
import { ClassicDocument } from "./Classic/ClassicDocument";
import { ModernDocument } from "./Modern/ModernDocument";

export const TEMPLATES: Record<string, ComponentType<{ cvData: ICVData }>> = {
  Classic: ClassicDocument,
  Modern: ModernDocument
};

export const TEMPLATE_NAMES = Object.keys(TEMPLATES);
