import type { AnswerStatus } from "../../types/collections.types";
import thumbsDown from "../../assets/thumbs_down.svg";
import thumbsUp from "../../assets/thumbs_up.svg";
import "./answer_status_badge.css";

interface AnswerStatusBadgeProps {
  status: AnswerStatus;
  isSelected?: boolean;
  variant?: "inline" | "badge";
  onClick?: () => void;
}

const STATUS_CONFIG: Record<AnswerStatus, { label: string; icon: string }> = {
  KNOWN: {
    label: "Знаю",
    icon: thumbsUp,
  },
  UNKNOWN: {
    label: "Не знаю",
    icon: thumbsDown,
  },
};

export default function AnswerStatusBadge({
  status,
  isSelected = false,
  variant = "badge",
  onClick,
}: AnswerStatusBadgeProps) {
  const { label, icon } = STATUS_CONFIG[status];
  const isInteractive = Boolean(onClick);

  const className = [
    "answer-status",
    `answer-status--${variant}`,
    isSelected && "answer-status--selected",
    isInteractive && "answer-status--interactive",
  ]
    .filter(Boolean)
    .join(" ");

  if (isInteractive) {
    return (
      <button type="button" onClick={onClick} className={className}>
        <img className="answer-status__icon" src={icon} alt="" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <div className={className}>
      <img className="answer-status__icon" src={icon} alt="" />
      <span>{label}</span>
    </div>
  );
}
