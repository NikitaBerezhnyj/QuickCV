import { ComponentType } from "react";
import { ICVData } from "@/types/ICVData";
import { ClassicDocument } from "./Classic/ClassicDocument";
import { ModernDocument } from "./Modern/ModernDocument";
import { MinimalDocument } from "./Minimal/MinimalDocument";

export const TEMPLATES: Record<string, ComponentType<{ cvData: ICVData }>> = {
  Classic: ClassicDocument,
  Modern: ModernDocument,
  Minimal: MinimalDocument
};

export const TEMPLATE_NAMES = Object.keys(TEMPLATES);
