import { useMemo, useState } from "react";
import "./collections_layout.css";
import { LIMIT } from "../../constants/constants";
import { useSearchParams } from "react-router-dom";
import Spinner from "../spinner/Spinner";
import CollectionsList from "../collections_list/CollectionsList";
import filter from "../../assets/filter.png";
import type { CollectionFilters } from "../../types/collections.types";
import Sidebar from "../sidebar/Sidebar";
import CollectionPagination from "../collection_pagination/CollectionPagination";
import { useGetCollectionsQuery } from "../../store/collectionsApi";
import { useGetSpecializationsQuery } from "../../store/mainApi";

export default function CollectionsLayout() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: CollectionFilters = useMemo(() => {
    const search = searchParams.get("search") || "";
    const specialization = searchParams.get("specialization")
      ? Number(searchParams.get("specialization"))
      : 11;
    const isFree = searchParams.has("isFree")
      ? searchParams.get("isFree") === "true"
      : null;

    return { search, specialization, isFree };
  }, [searchParams]);

  const currentPage = useMemo(() => {
    const page = Number(searchParams.get("page"));
    return page > 0 ? page : 1;
  }, [searchParams]);

  const [openFilter, setOpenFilter] = useState(false);

  const {
    data: collectionsData,
    isFetching,
    isError,
    refetch,
  } = useGetCollectionsQuery({
    page: currentPage,
    limit: LIMIT,
    filters: filters,
  });

  const { data: specializations } = useGetSpecializationsQuery();

  const collections = collectionsData?.data || [];

  const totalPages = Math.ceil((collectionsData?.total || 0) / LIMIT);

  const updateFilter = (newParams: CollectionFilters) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);

      Object.entries(newParams).forEach(([key, value]) => {
        const isEmpty =
          value === "" ||
          value === undefined ||
          value === null ||
          (Array.isArray(value) && value.length === 0);

        if (isEmpty) {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      });

      params.delete("page");

      return params;
    });
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      if (newPage > 1) {
        params.set("page", String(newPage));
      } else {
        params.delete("page");
      }
      return params;
    });
  };

  return (
    <main>
      <div className="container">
        <div className="collections-layout">
          <div className="collections-column">
            <div className="collections-header">
              <h1 className="collections-title">Коллекции</h1>

              <img
                onClick={() => setOpenFilter(true)}
                className="collections-filter"
                src={filter}
                alt="Фильтр"
              />
            </div>
            {isFetching && <Spinner />}
            {!isFetching && isError && (
              <div className="collections-error">
                <p className="collections-error__text">
                  Не удалось загрузить коллекции
                </p>
                <button
                  className="collections-error__btn"
                  onClick={() => refetch()}
                >
                  Повторить попытку
                </button>
              </div>
            )}
            {!isFetching && !isError && (
              <>
                <CollectionsList collections={collections ?? []} />

                {totalPages > 1 && (
                  <CollectionPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            )}
          </div>

          <Sidebar
            isOpen={openFilter}
            onClose={() => setOpenFilter(false)}
            specializations={specializations ?? []}
            filters={filters}
            onUpdateFilter={updateFilter}
          />
        </div>
      </div>
    </main>
  );
}
