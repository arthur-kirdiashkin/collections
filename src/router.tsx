import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import CollectionsLayout from "./components/collections_layout/CollectionsLayout";
import NotFound from "./components/NotFound";
import CollectionPage from "./pages/collection_page/CollectionPage";
import QuestionPage from "./pages/question_page/QuestionPage";
import QuizPage from "./pages/quiz_page/QuizPage";
import QuizSessionPage from "./pages/quiz_session_page/QuizSessionPage";
import QuizResultPage from "./pages/quiz_result_page/QuizResultPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/collections" replace />,
      },

      {
        path: "collections",
        children: [
          {
            index: true,
            element: <CollectionsLayout />,
          },
          {
            path: ":collectionId",
            element: <CollectionPage />,
          },
        ],
      },
      {
        path: "/questions/:questionId",
        element: <QuestionPage />,
      },
      {
        path: "/quiz",
        element: <QuizPage />,
      },
      {
        path: "/quiz/:specializationId",
        element: <QuizSessionPage />,
      },
      {
        path: "/quiz/result",
        element: <QuizResultPage />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
