import { createPortal } from "react-dom";
import iconsModal from "../../assets/modal.svg";
import { BENEFITS, PREVIEW_SKILLS } from "../../constants/constants";
import QuizModalCheckLine from "./QuizModalCheckLine";
import "./quiz_modal.css";

interface QuizModalProps {
  onClose: () => void;
}

export default function QuizModal({ onClose }: QuizModalProps) {
  return createPortal(
    <div onClick={onClose} className="quiz-modal">
      <div onClick={(e) => e.stopPropagation()} className="quiz-modal__body">
        <div className="quiz-body__left">
          <img
            className="quiz-modal-body__img"
            src={iconsModal}
            alt="иконка в модалке"
          />
          <h2 className="quiz-modal__title">Станьте членом сообщества</h2>
          <p className="quiz-modal__subtitle">
            Хотите видеть весь свой прогресс?
            <br />С подпиской вы получите доступ ко всем метрикам:
          </p>
          <ul className="quiz-modal__check-list">
            {BENEFITS.map((e) => (
              <QuizModalCheckLine key={e} title={e} />
            ))}
          </ul>
          <button type="button" className="quiz-modal__btn">
            Стать участником
          </button>
          <p className="quiz-modal__footer">7 дней бесплатно</p>
        </div>

        <div className="quiz-body__right">
          <div className="quiz-body-preview">
            <h2 className="quiz-modal-preview__title">Прогресс</h2>

            <div className="quiz-modal-preview__banner">
              <p className="quiz-modal-preview__banner-text">
                Пройдено 3 из 3 вопрос изучен!
              </p>
              <div className="quiz-modal-preview__segments">
                <span className="quiz-modal-preview__segment" />
                <span className="quiz-modal-preview__segment quiz-modal-preview__segment--active" />
                <span className="quiz-modal-preview__segment" />
              </div>
            </div>

            <div className="quiz-modal-preview__skills">
              {PREVIEW_SKILLS.map((skill) => (
                <div key={skill.title} className="quiz-modal-preview__skill">
                  <div className="quiz-modal-preview__skill-top">
                    <span>{skill.title}</span>
                    <span>{skill.percent}%</span>
                  </div>
                  <div className="quiz-modal-preview__track">
                    <div
                      className="quiz-modal-preview__fill"
                      style={{ width: `${skill.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
