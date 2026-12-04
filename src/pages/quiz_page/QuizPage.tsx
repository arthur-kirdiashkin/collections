import { useState } from "react";
import SidebarGroup from "../../components/sidebar/SidebarGroup";
import {
  useGetSkillsQuery,
  useGetSpecializationsQuery,
} from "../../store/mainApi";
import "./quiz_page.css";
import { COMPLEXITY_OPTIONS, MODE_OPTIONS } from "../../constants/constants";
import arrowRight from "../../assets/arrow_right.png";
import { useNavigate } from "react-router-dom";

export default function QuizPage() {
  const { data: specializations } = useGetSpecializationsQuery();

  const [selectedSpecialization, setSelectedSpecialization] =
    useState<number>(11);

  const { data: skills } = useGetSkillsQuery(selectedSpecialization);

  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/quiz/${selectedSpecialization}`);
  };

  return (
    <div className="container">
      <section className="quiz-layout">
        <h1 className="quiz-title">Собеседование</h1>
        <div className="quiz-info">
          <div className="quiz-column__left">
            <SidebarGroup
              items={specializations}
              selected={selectedSpecialization}
              onSelected={(id?: number) => {
                if (id !== undefined) {
                  setSelectedSpecialization(id);
                }
              }}
              title="Специализация"
            />
            {skills?.length !== 0 && (
              <SidebarGroup
                disabled={true}
                items={skills}
                onSelected={() => {}}
                title="Категории вопросов"
              />
            )}
          </div>
          <div className="quiz-column__right">
            <SidebarGroup
              disabled={true}
              items={COMPLEXITY_OPTIONS}
              onSelected={() => {}}
              title="Уровень сложности"
            />

            <SidebarGroup
              disabled={true}
              items={MODE_OPTIONS}
              onSelected={() => {}}
              title="Выберите режим"
            />
            <div className="quiz-counter">
              <h3 className="sidebar-group__title">Количество вопросов</h3>
              <div className="quiz-counter__box">
                <button type="button" className="quiz-counter__btn" disabled>
                  −
                </button>
                <span className="quiz-counter__value">35</span>
                <button type="button" className="quiz-counter__btn" disabled>
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
        <button className="quiz-button" onClick={handleClick}>
          <p className="quiz-button__title">Начать</p>
          <img className="quiz-button__img" src={arrowRight} alt="стрелка" />
        </button>
      </section>
    </div>
  );
}
