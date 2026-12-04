import { useState } from "react";
import "./sidebar-group.css";
import SidebarChip from "./SidebarChip";
import { AuthTooltip } from "../auth_tooltip/AuthTooltip";

interface SidebarItem {
  id: number | string;
  title: string;
  imageSrc?: string | null;
}

interface SidebarGroupProps {
  title: string;
  items?: SidebarItem[];
  selected?: (number | string)[] | number | string | boolean | null;
  onSelected: (value: any) => void;
  limit?: number;
  disabled?: boolean;
}

export default function SidebarGroup({
  title,
  items = [],
  selected,
  onSelected,
  limit = 6,
  disabled,
}: SidebarGroupProps) {
  const [show, setShow] = useState(false);

  const displayedItems = show ? items : items.slice(0, limit);

  const isItemActive = (id: SidebarItem["id"]) => {
    return selected === id;
  };

  const isItemSelected = (id: SidebarItem["id"]) => {
    onSelected(selected === id ? undefined : id);
  };

  return (
    <div className="sidebar-group">
      <h3 className="sidebar-group__title">{title}</h3>
      <div className="sidebar-group__content">
        {displayedItems.map((item) => {
          const chip = (
            <SidebarChip
              key={item.id}
              isActive={isItemActive(item.id)}
              onClick={() => isItemSelected(item.id)}
              value={item.title}
              imageSrc={item.imageSrc}
              disabled={disabled}
            />
          );

          return disabled ? (
            <AuthTooltip key={item.id}>{chip}</AuthTooltip>
          ) : (
            chip
          );
        })}
      </div>
      {items.length > limit ? (
        <p
          className="sidebar-group__btn"
          onClick={() => setShow((prev) => !prev)}
        >
          {!show ? "Посмотреть еще" : "Скрыть"}
        </p>
      ) : null}
    </div>
  );
}
