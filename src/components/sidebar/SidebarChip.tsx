import "./sidebar_chip.css";
import placeholderIcon from "../../assets/place.png";
import { useEffect, useState } from "react";

interface SidebarChipProps {
  onClick?: () => void;
  value: string;
  isActive: boolean;
  imageSrc: string | null | undefined;
  disabled?: boolean;
}

export default function SidebarChip({
  onClick,
  value,
  isActive,
  imageSrc = "",
  disabled,
}: SidebarChipProps) {
  const [imgSrc, setImgSrc] = useState(imageSrc || placeholderIcon);

  useEffect(() => {
    setImgSrc(imageSrc || placeholderIcon);
  }, [imageSrc]);

  return (
    <div
      onClick={disabled ? undefined : onClick}
      className={`sidebar-chip ${isActive ? "selected" : ""} ${disabled ? "disabled" : ""}`}
    >
      {imageSrc && (
        <img
          className="sidebar-image"
          src={imgSrc}
          alt=""
          onError={() => setImgSrc(placeholderIcon)}
        />
      )}
      <p className="sidebar-chip__text">{value}</p>
    </div>
  );
}
