import { Pie, PieChart } from "recharts";
import { useAppSelector } from "../../store/store";
import "./quiz_statistic_card.css";
import StatisticCounterItem from "../statistic_counter_item/StatisticCounterItem";
import SkillProgressBar from "../skill_progress_bar/SkillProgressBar";
import type { QuizSkill } from "../../types/quiz.types";
import { useMemo, useState } from "react";
import arrowRight from "../../assets/arrow_right.png";
import QuizModal from "../quiz_modal/QuizModal";

export default function QuizStatisticCard() {
  const questions = useAppSelector((state) => state.quiz.historyQuestions);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalCount = questions.length;
  const knownCount = questions.filter((q) => q.userAnswer === "KNOWN").length;

  const newCount = questions.filter((q) => !q.userAnswer).length;

  const processCount = questions.filter(
    (q) => q.userAnswer === "UNKNOWN",
  ).length;

  const remainingCount = totalCount - knownCount;

  const bgData = [{ name: "Фон", value: 1, fill: "#FDE6A8" }];

  const progressData = [
    { name: "Изучено", value: knownCount, fill: "#0F8B2D" },
    { name: "Осталось", value: remainingCount, fill: "transparent" },
  ];

  const progressPercent =
    totalCount > 0 ? Math.round((knownCount / totalCount) * 100) : 0;

  const statisticDiagram = [
    { label: "Всего", value: totalCount },
    { label: "Новые", value: newCount },
    { label: "В процессе", value: processCount },
    { label: "Изучено", value: knownCount },
  ];

  const progressBarItems = useMemo(() => {
    return Array.from(
      questions
        .reduce((acc, value) => {
          const skills = value.questionSkills;

          skills.forEach((skill) => {
            if (!acc.has(skill.id)) {
              acc.set(skill.id, {
                title: skill.title,
                total: 0,
                answered: 0,
                known: 0,
              });
            }

            const skillItem = acc.get(skill.id);

            if (skillItem) {
              skillItem.total += 1;
              if (value.userAnswer) {
                skillItem.answered += 1;
              }
              if (value.userAnswer === "KNOWN") {
                skillItem.known += 1;
              }
            }
          });

          return acc;
        }, new Map<number, QuizSkill>())
        .values(),
    );
  }, [questions]);

  return (
    <section className="quiz-statistic">
      <div className="quiz-statistic__header">
        <h2 className="quiz-statistic__title">Умный режим изучения вопросов</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="quiz-statistic__btn"
        >
          <p className="quiz-statistic__btn-title">Посмотреть статистику</p>
          <img src={arrowRight} alt="стрелка" />
        </button>
      </div>
      <div className="quiz-diagram">
        <div className="quiz-diagram__left">
          <p className="quiz-diagram__title">Статистика пройденных вопросов</p>
          <div className="quiz-diagram__circle">
            <PieChart width={240} height={240}>
              <Pie
                data={bgData}
                dataKey="value"
                cx="50%"
                cy="50%"
                innerRadius={95}
                outerRadius={115}
                stroke="none"
              />

              <Pie
                data={progressData}
                dataKey="value"
                cx="50%"
                cy="50%"
                innerRadius={95}
                outerRadius={115}
                startAngle={90}
                cornerRadius={12}
                stroke="none"
              />
            </PieChart>
            <div className="quiz-diagram-info">
              <p className="quiz-diagram-info__title">{progressPercent}%</p>
              <p className="quiz-diagram-info__subtitle">Изучено</p>
            </div>
          </div>
          <div className="quiz-diagram__statistic">
            {statisticDiagram.map(({ label, value }) => (
              <StatisticCounterItem key={label} label={label} value={value} />
            ))}
          </div>
        </div>
        <div className="quiz-skills">
          <p className="quiz-skills__title">Прогресс обучения по навыкам</p>
          <div className="quiz-skills__info-list">
            {progressBarItems.map((e) => (
              <SkillProgressBar
                key={e.title}
                title={e.title}
                answered={e.answered}
                known={e.known}
                total={e.total}
              />
            ))}
          </div>
        </div>
      </div>
      {isModalOpen && <QuizModal onClose={() => setIsModalOpen(false)} />}
    </section>
  );
}
