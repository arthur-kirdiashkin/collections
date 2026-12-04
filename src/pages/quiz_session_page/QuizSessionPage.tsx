import { useParams } from "react-router-dom";
import { useGetQuizQuery } from "../../store/quizApi";
import "./quiz_session_page.css";
import Spinner from "../../components/spinner/Spinner";
import QuizQuestionCard from "../../components/quiz_question_card/QuizQuestionCard";
import { useAppSelector } from "../../store/store";

export default function QuizSessionPage() {
  const { specializationId } = useParams();

  const currentId = Number(specializationId);

  const {
    data: { questions = [], fullCount = 0 } = {},
    isLoading,
    isError,
  } = useGetQuizQuery(
    {
      specialization: currentId,
    },
    { skip: !currentId },
  );

  console.log("questions", questions);

  const index = useAppSelector((state) => state.quiz.currentIndex);

  const currentNumber = index + 1;

  const progressPercent = (currentNumber / fullCount) * 100;

  console.log(questions);

  return (
    <div className="container">
      <section className="quiz-session-layout">
        {isLoading && !isError && <Spinner />}
        {!isLoading && isError && <h1>Не удалось загрузить вопросы</h1>}
        {!isLoading && !isError && (
          <div className="quiz-session-column">
            <div className="quiz-session__progress">
              <div className="quiz-session__progress-top">
                <p>Вопросы собеседования</p>
                <span className="quiz-progress__counter">
                  {currentNumber}/{fullCount}
                </span>
              </div>
              <div className="quiz-progress-bar">
                <div
                  className="quiz-progress__line"
                  style={{
                    width: `${progressPercent}%`,
                    maxWidth: "100%",
                    height: "10px",
                    backgroundColor: "#6A0BFF",
                    borderRadius: "5px",
                  }}
                ></div>
              </div>
            </div>
            <QuizQuestionCard />
          </div>
        )}
      </section>
    </div>
  );
}
