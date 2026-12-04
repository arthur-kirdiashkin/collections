import { useAppSelector } from "../../store/store";
import QuizQuestionItem from "../quiz_question_item/QuizQuestionItem";
import "./quiz_questions.css";
import { selectAnsweredQuestions } from "../../store/quizSlice";

export default function QuizQuestions() {
  const questions = useAppSelector(selectAnsweredQuestions);

  return (
    <div className="quiz-questions">
      <h2 className="quiz-questions__title">
        Список пройденных вопросов собеседования
      </h2>
      <div className="quiz-questions__list">
        {questions.map((question) => (
          <QuizQuestionItem key={question.id} question={question} />
        ))}
      </div>
    </div>
  );
}
