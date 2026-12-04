import type { Question } from "./collections.types";

export interface MockQuizResponse {
  id: string;
  startDate: string;
  fullCount: number;
  skills: string[];
  questions: Question[];
}

export interface GetMockQuizParams {
  specialization: number;
  limit?: number;
  skills?: string[];
  complexity?: number[];
}

export type AnswerStatus = "KNOWN" | "UNKNOWN";

export interface QuizSkill {
  title: string;
  known: number;
  answered: number;
  total: number;
}
