import type { Question } from "../../types/collections.types";
import placeholderIcon from "../../assets/place.png";
import { useState } from "react";
import AnswerStatusBadge from "../answer_status_badge/AnswerStatusBadge";
import "./quiz_question_item.css";
import { useNavigate } from "react-router-dom";

interface QuizQuestionItemProps {
  question: Question;
}

export default function QuizQuestionItem({ question }: QuizQuestionItemProps) {
  const [imgSrc, setImgSrc] = useState(question.imageSrc || placeholderIcon);

  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/questions/${question.id}`);
  };

  return (
    <div onClick={handleClick} className="quiz-question-item">
      <div className="quiz-question-item__right">
        <img
          className="quiz-question-item__img"
          src={imgSrc}
          alt="иконка вопроса"
          onError={() => setImgSrc(placeholderIcon)}
        />
      </div>
      <div className="quiz-question-item__left">
        <p className="quiz-question-item__title">{question.title}</p>
        <div className="quiz-question-item__status">
          {question.userAnswer && (
            <AnswerStatusBadge
              status={question.userAnswer}
              isSelected={question.userAnswer === "KNOWN"}
            />
          )}
        </div>
      </div>
    </div>
  );
}
