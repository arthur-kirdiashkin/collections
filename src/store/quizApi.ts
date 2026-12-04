import type { GetMockQuizParams, MockQuizResponse } from "../types/quiz.types";
import { baseApi } from "./baseApi";
import { setQuestions } from "./quizSlice";

export const quizApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getQuiz: builder.query<MockQuizResponse, GetMockQuizParams>({
      query: (params) => ({
        url: "/interview-preparation/quizzes/mock/new",
        params,
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;

        dispatch(setQuestions(data.questions));
      },
    }),
  }),
});

export const { useGetQuizQuery } = quizApi;
