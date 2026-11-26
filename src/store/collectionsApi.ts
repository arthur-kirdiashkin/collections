import type {
  Collection,
  CollectionsParams,
  PaginationResponse,
} from "../types/collections.types";
import { baseApi } from "./baseApi";

export const collectionsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCollections: builder.query<
      PaginationResponse<Collection>,
      CollectionsParams
    >({
      query: ({
        page,
        limit,
        filters: {
          specialization = undefined,
          keywords = [],
          search = "",
          isFree = null,
        },
      }) => ({
        url: "/collections/public",
        params: {
          page,
          limit,
          isFree: isFree ?? undefined,
          specializations:
            specialization !== undefined ? specialization : undefined,
          keywords: keywords.length ? keywords : undefined,
          titleOrDescriptionSearch: search.trim() || undefined,
        },
      }),
    }),
    getCollection: builder.query<Collection, number>({
      query: (id) => `/collections/${id}/public`,
    }),
  }),
});

export const { useGetCollectionQuery, useGetCollectionsQuery } = collectionsApi;
