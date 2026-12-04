import "./skill_progress_bar.css";

interface SkillProgressBarProps {
  title: string;
  known: number;
  answered: number;
  total: number;
}

export default function SkillProgressBar({
  title,
  total,
  answered,
  known,
}: SkillProgressBarProps) {
  const knownPercent = total > 0 ? (known / total) * 100 : 0;

  const answeredPercent = total > 0 ? (answered / total) * 100 : 0;

  return (
    <div className="quiz-result__skill-item">
      <div className="quiz-result__skill-top">
        <span className="quiz-result__skill-name">{title}</span>
        <span className="quiz-result__skill-count">
          {known}/{total}
        </span>
      </div>
      <div className="quiz-result__progress-track">
        <div
          className="quiz-result__progress-fill"
          style={{
            position: "absolute",
            width: `${answeredPercent}%`,
            borderRadius: "5px",
            height: "12px",
            maxWidth: "100%",
            backgroundColor: "#6A0BFF",
          }}
        ></div>
        <div
          className="quiz-result__progress-known"
          style={{
            position: "absolute",
            width: `${knownPercent}%`,
            borderRadius: "5px",
            height: "12px",
            maxWidth: "100%",
            backgroundColor: "#400799",
          }}
        ></div>
      </div>
    </div>
  );
}
