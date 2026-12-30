"use client";

import Image from "next/image";
import Tooltip from "@mui/material/Tooltip";

export default function PortfolioTooltip({ children, title, placement = "bottom", ...props }) {
  return (
    <Tooltip
      {...props}
      title={
        <span className="portfolio-tooltip__content">
          <span className="portfolio-tooltip__text">{title}</span>
          <Image
            className="portfolio-tooltip__navi"
            src="/navi.webp"
            alt=""
            width={347}
            height={330}
          />
        </span>
      }
      placement={placement}
      arrow
      enterDelay={180}
      slotProps={{
        popper: {
          className: "portfolio-tooltip__popper",
        },
      }}
    >
      {children}
    </Tooltip>
  );
}
