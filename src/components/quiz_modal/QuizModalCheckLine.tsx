import check from "../../assets/check.svg";
import "./quiz_modal_check_line.css";

export default function QuizModalCheckLine({ title }: { title: string }) {
  return (
    <div className="quiz-modal-check-line">
      <img
        className="quiz-modal-check-line__img"
        src={check}
        alt="иконка-галочка"
      />
      <p className="quiz-modal-check-line__title">{title}</p>
    </div>
  );
}
