import type {
  PaginationResponse,
  Specialization,
} from "../types/collections.types";
import { baseApi } from "./baseApi";

export const mainApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSpecializations: builder.query<Specialization[], void>({
      async queryFn(_arg, _queryApi, _extraOptions, fetchWithBQ) {
        const firstRes = await fetchWithBQ("/specializations");

        if (firstRes.error) {
          return { error: firstRes.error };
        }

        const firstData = firstRes.data as PaginationResponse<Specialization>;
        const total = firstData.total || 0;
        const data = firstData.data || [];

        if (total <= data.length) {
          return { data };
        }

        const fullRes = await fetchWithBQ({
          url: "/specializations",
          params: { limit: total },
        });

        if (fullRes.error) {
          return { error: fullRes.error };
        }

        const fullData = fullRes.data as PaginationResponse<Specialization>;
        return { data: fullData.data || [] };
      },
    }),
  }),
});

export const { useGetSpecializationsQuery } = mainApi;
