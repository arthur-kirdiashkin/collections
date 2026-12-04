import { useAppDispatch, useAppSelector } from "../../store/store";
import leftIcon from "../../assets/chevrone_Left.svg";
import rightIcon from "../../assets/chevrone_right.svg";
import "./quiz_question_card.css";
import { useState } from "react";
import DOMPurify from "dompurify";
import placeholderIcon from "../../assets/place.png";
import { setCurrentIndex, setStatus } from "../../store/quizSlice";
import { useNavigate } from "react-router-dom";
import AnswerStatusBadge from "../answer_status_badge/AnswerStatusBadge";

export default function QuizQuestionCard() {
  const index = useAppSelector((state) => state.quiz.currentIndex);

  const questions = useAppSelector((state) => state.quiz.questions);

  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const question = questions[index];

  const { title, shortAnswer, imageSrc, userAnswer } = question;

  const [isShow, setIsShow] = useState(false);

  const cleanContent = DOMPurify.sanitize(shortAnswer || "");

  const [imgSrc, setImgSrc] = useState(imageSrc || placeholderIcon);

  const handleClickForward = () => {
    dispatch(setCurrentIndex(index + 1));
    setIsShow(false);
  };

  const handleClickBack = () => {
    dispatch(setCurrentIndex(index - 1));
    setIsShow(false);
  };

  const handleQuizResult = () => {
    navigate("/quiz/result");
  };

  return (
    <div key={question.id} className="quiz-question">
      <div className="quiz-question__nav">
        <button
          onClick={handleClickBack}
          disabled={index <= 0}
          className={`quiz-question__btn ${index <= 0 ? "disabled" : ""}`}
        >
          <img
            className="question-back__icon"
            src={leftIcon}
            alt="Стрелка влево"
          />
          <span className="question-back__text">Назад</span>
        </button>
        <button
          onClick={handleClickForward}
          disabled={index + 1 >= questions.length || !userAnswer}
          className={`quiz-question__btn ${index + 1 >= questions.length ? "disabled" : ""} ${!userAnswer ? "not-allowed" : ""}`}
        >
          <span className="question-back__text">Вперед</span>
          <img
            className="question-back__icon"
            src={rightIcon}
            alt="Стрелка вправо"
          />
        </button>
      </div>
      <div className="quiz-question__body">
        <div className="quiz-question__main">
          <div className="quiz-question__info">
            <div className="quiz-question__circle"></div>
            <div className="quiz-question__title">{title}</div>
          </div>
          <p
            className="quiz-question__answer-btn"
            onClick={() => setIsShow((prev) => !prev)}
          >
            {!isShow ? "Посмотреть ответ" : "Скрыть ответ"}
          </p>
          {isShow && (
            <div dangerouslySetInnerHTML={{ __html: cleanContent }}></div>
          )}
        </div>
        <div className="quiz-question__right">
          <img
            className="quiz-question__img"
            src={imgSrc}
            alt="иконка вопроса"
            onError={() => setImgSrc(placeholderIcon)}
          />
        </div>
        <div className="quiz-question__status-info">
          <AnswerStatusBadge
            status="UNKNOWN"
            variant="inline"
            isSelected={userAnswer === "UNKNOWN"}
            onClick={() =>
              dispatch(setStatus({ id: question.id, status: "UNKNOWN" }))
            }
          />
          <AnswerStatusBadge
            status="KNOWN"
            variant="inline"
            isSelected={userAnswer === "KNOWN"}
            onClick={() =>
              dispatch(setStatus({ id: question.id, status: "KNOWN" }))
            }
          />
        </div>
      </div>
      <hr className="quiz-question__line" />
      <button onClick={handleQuizResult} className="quiz-question-cancel__btn">
        Завершить
      </button>
    </div>
  );
}
