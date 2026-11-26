import { useState } from "react";
import { useParams } from "react-router-dom";
import Spinner from "../../components/spinner/Spinner";
import CollectionBanner from "../../components/collection_banner/CollectionBanner";
import { LIMIT } from "../../constants/constants";
import QuestionList from "../../components/question_list/QuestionList";
import CollectionPagination from "../../components/collection_pagination/CollectionPagination";
import "./collection_page.css";
import CollectionInfoSidebar from "../../components/collection_info_sidebar/CollectionInfoSidebar";
import { useGetCollectionQuery } from "../../store/collectionsApi";
import { useGetQuestionsQuery } from "../../store/questionsApi";

export default function CollectionPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const [isOpen, setIsOpen] = useState(false);

  const { collectionId } = useParams<{ collectionId: string }>();

  const currentId = Number(collectionId);

  const {
    data: collection,
    isLoading: isCollectionLoading,
    isError,
    refetch,
  } = useGetCollectionQuery(currentId, { skip: Number.isNaN(currentId) });

  const {
    data: questionsData,
    isFetching: isQuestionsLoading,
    isError: isQuestionsError,
    refetch: refetchQuestions,
  } = useGetQuestionsQuery(
    {
      page: currentPage,
      collection: currentId,
    },
    { skip: Number.isNaN(currentId) },
  );

  const { data: questions = [], total = 0 } = questionsData ?? {};

  const totalPages = Math.ceil((total || 0) / LIMIT);

  const pageTitle = collection?.specializations?.length
    ? collection?.specializations.map((s) => s.title).join(", ")
    : collection?.keywords?.join(", ");

  return (
    <section>
      <div className="container">
        <div className="collection-layout">
          {isCollectionLoading && <Spinner />}

          {!isCollectionLoading && (isError || !collection) && (
            <div className="collections-error">
              <p className="collections-error__text">
                Не удалось загрузить коллекцию
              </p>
              <button
                className="collections-error__btn"
                onClick={() => refetch()}
              >
                Повторить попытку
              </button>
            </div>
          )}

          {!isCollectionLoading && collection && (
            <>
              <div className="collection-coll">
                <CollectionBanner
                  handleOpen={() => setIsOpen(true)}
                  imageSrc={collection.imageSrc}
                  title={collection.title}
                  description={collection.description}
                />

                <div className="collection-quest">
                  <h2 className="collection-quest__title">
                    Вопросы {pageTitle}
                  </h2>

                  {!isQuestionsLoading && (isQuestionsError || !questions) && (
                    <div className="collections-error">
                      <p className="collections-error__text">
                        Не удалось загрузить вопросы
                      </p>
                      <button
                        className="collections-error__btn"
                        onClick={() => refetchQuestions()}
                      >
                        Повторить попытку
                      </button>
                    </div>
                  )}

                  {isQuestionsLoading ? (
                    <Spinner />
                  ) : (
                    <QuestionList
                      questions={questions}
                      collectionId={currentId}
                    />
                  )}

                  {!isQuestionsLoading && totalPages > 1 && (
                    <div className="collection-pagination__container">
                      <CollectionPagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                      />
                    </div>
                  )}
                </div>
              </div>

              <CollectionInfoSidebar
                collection={collection}
                handleClose={() => setIsOpen(false)}
                isOpen={isOpen}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
