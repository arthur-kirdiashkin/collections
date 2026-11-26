import type {
  PaginationResponse,
  Question,
  QuestionsParams,
} from "../types/collections.types";
import { baseApi } from "./baseApi";

export const questionsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getQuestions: builder.query<
      Omit<PaginationResponse<Question>, "limit" | "page">,
      QuestionsParams
    >({
      query: ({ page, collection }) => ({
        url: "/questions/public-questions",
        params: {
          page,
          collection,
        },
      }),
    }),
    getQuestion: builder.query<Question, number>({
      query: (id) => `/questions/public-questions/${id}`,
    }),
  }),
});

export const { useGetQuestionQuery, useGetQuestionsQuery } = questionsApi;
