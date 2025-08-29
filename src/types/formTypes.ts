import type { z } from "zod";

export type QuestionType = "text" | "radio" | "checkbox";

export interface Question {
  id: string;
  type: QuestionType;
  label: string;
  options?: string[];
  required?: boolean;
  schema?: z.ZodTypeAny;
}

export interface Screen {
  id: string;
  questions: Question[];
}

export interface Chapter {
  id: string;
  title: string;
  screens: Screen[];
}

export interface FormConfig {
  chapters: Chapter[];
}
