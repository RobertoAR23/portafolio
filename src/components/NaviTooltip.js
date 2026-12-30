"use client";

import { useState } from "react";
import Image from "next/image";
import Tooltip from "@mui/material/Tooltip";

const validPositions = new Set([
  "top-left",
  "top-right",
  "bottom-left",
  "bottom-right",
]);

export default function NaviTooltip({
  messages = ["¡Hey! Explora mis proyectos y conoce cómo trabajo."],
  position = "bottom-right",
  ariaLabel = "Abrir consejo de Navi",
}) {
  const safeMessages = Array.isArray(messages) && messages.length > 0
    ? messages
    : [String(messages || "¡Hey!")];
  const safePosition = validPositions.has(position) ? position : "bottom-right";
  const [messageIndex, setMessageIndex] = useState(0);

  const showNextMessage = () => {
    setMessageIndex((current) => (current + 1) % safeMessages.length);
  };

  return (
    <div className={`navi-tooltip navi-tooltip--${safePosition}`}>
      <Tooltip
        title={safeMessages[messageIndex]}
        placement={safePosition.endsWith("right") ? "left" : "right"}
        arrow
        enterDelay={180}
        slotProps={{
          popper: {
            className: "navi-tooltip__popper",
          },
        }}
      >
        <button
          type="button"
          className="navi-tooltip__button"
          onClick={showNextMessage}
          aria-label={ariaLabel}
        >
          <Image
            className="navi-tooltip__image"
            src="/navi.webp"
            alt=""
            width={347}
            height={330}
            priority
          />
        </button>
      </Tooltip>
    </div>
  );
}
