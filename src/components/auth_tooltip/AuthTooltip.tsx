import { useEffect, useRef, useState, type ReactNode } from "react";
import "./auth_tooltip.css";

interface AuthTooltipProps {
  children: ReactNode;
  text?: string;
}

export const AuthTooltip = ({
  children,
  text = "Доступно только для зарегистрированных пользователей",
}: AuthTooltipProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = () => {
      if (wrapperRef.current) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <div ref={wrapperRef} className="tooltip-wrapper">
      <div
        onClick={() => setIsOpen((prev) => !prev)}
        className="tooltip-trigger"
      >
        {children}
      </div>

      {isOpen && <div className="quiz-tooltip">{text}</div>}
    </div>
  );
};
