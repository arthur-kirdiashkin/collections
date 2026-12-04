import QuizQuestions from "../../components/quiz_questions/QuizQuestions";
import QuizStatisticCard from "../../components/quiz_statistic_card/QuizStatisticCard";
import "./quiz_result_page.css";

export default function QuizResultPage() {
  return (
    <div className="container">
      <div className="quiz-result-layout">
        <QuizStatisticCard />
        <QuizQuestions />
      </div>
    </div>
  );
}
