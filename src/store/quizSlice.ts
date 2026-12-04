import {
  createSelector,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { AnswerStatus, Question } from "../types/collections.types";
import type { RootState } from "./store";

interface QuizState {
  specializationId: number;
  questions: Question[];
  historyQuestions: Question[];
  currentIndex: number;
}

const initialQuizState: QuizState = {
  specializationId: 11,
  questions: [],
  historyQuestions: [],
  currentIndex: 0,
};

const loadState = (): QuizState => {
  try {
    const cacheState = localStorage.getItem("quiz");
    if (!cacheState) return initialQuizState;

    const parsed = JSON.parse(cacheState);
    return {
      ...initialQuizState,
      ...parsed,
    };
  } catch {
    return initialQuizState;
  }
};

const selectAllQuestions = (state: RootState) => state.quiz.questions;

export const selectAnsweredQuestions = createSelector(
  [selectAllQuestions],
  (questions) => questions.filter((q) => q.userAnswer),
);

export const quizSlice = createSlice({
  name: "quiz",
  initialState: loadState(),
  reducers: {
    setCurrentIndex: (state, action) => {
      state.currentIndex = action.payload;
    },
    setQuestions: (state, action: PayloadAction<Question[]>) => {
      state.currentIndex = 0;
      state.questions = action.payload;

      action.payload.forEach((e) => {
        const historyQues = state.historyQuestions.find(
          (historyQues) => historyQues.id === e.id,
        );
        if (!historyQues) {
          state.historyQuestions.push({ ...e });
        }
      });
    },
    setStatus: (
      state,
      action: PayloadAction<{ id: number; status: AnswerStatus }>,
    ) => {
      const { id, status } = action.payload;

      const question = state.questions.find((ques) => ques.id === id);
      if (question) {
        question.userAnswer = status;
      }

      const historyQues = state.historyQuestions.find((q) => q.id === id);
      if (historyQues) {
        historyQues.userAnswer = status;
      } else if (question) {
        state.historyQuestions.push({ ...question });
      }
    },
  },
});

export const { setCurrentIndex, setQuestions, setStatus } = quizSlice.actions;
