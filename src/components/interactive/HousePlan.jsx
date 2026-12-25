import React from "react";

// A sample 2BHK plan drawn for this site: 10 m x 8 m, 1 m = 100 units.
// Room sizes are measured to wall centre lines and add up to 80 square metres.
const ROOMS = [
  { id: "kitchen", name: "Kitchen", x: 0, y: 0, w: 500, h: 300 },
  { id: "living", name: "Living and dining", x: 0, y: 300, w: 500, h: 500 },
  { id: "bed1", name: "Bedroom 1", x: 500, y: 0, w: 500, h: 310 },
  { id: "passage", name: "Passage", x: 500, y: 310, w: 240, h: 180 },
  { id: "bath", name: "Bathroom", x: 740, y: 310, w: 260, h: 180 },
  { id: "bed2", name: "Bedroom 2", x: 500, y: 490, w: 500, h: 310 },
];

// Wall runs with the door gaps already cut out.
const OUTER = "M100 800H0V0H1000V800H190";
const INNER = "M0 300H340M430 300H500M500 0V310M500 490V800M500 310H560M650 310H1000M500 490H560M650 490H1000";
const BATH_WALL = "M740 310V490";
const BATH_WALL_WITH_DOOR = "M740 310V360M740 440V490";
const WINDOWS = "M150 0H300M0 480V640M1000 100V230M1000 580V710M1000 370V430";
const DOORS = [
  "M190 800V710A90 90 0 0 0 100 800", // main door
  "M560 310V220A90 90 0 0 1 650 310", // bedroom 1
  "M560 490V580A90 90 0 0 0 650 490", // bedroom 2
];
const BATH_DOOR = "M740 360H820A80 80 0 0 1 740 440";

const HousePlan = ({ bathDoor = true, dimensions = false, areas = false, marked = {}, onRoom, title }) => (
  <svg
    viewBox={dimensions ? "-90 -90 1110 910" : "-20 -20 1040 840"}
    className="w-full h-auto block bg-background"
    role={onRoom ? "group" : "img"}
    aria-label={title}>
    {ROOMS.map((r) => {
      const fill = marked[r.id] === "found" ? "#EB4025" : marked[r.id] === "ok" ? "#e4e4e4" : "#fff";
      const small = r.w < 300;
      const press = onRoom && (() => onRoom(r));
      return (
        <g
          key={r.id}
          {...(press && {
            role: "button",
            tabIndex: 0,
            "aria-label": `Check the ${r.name.toLowerCase()}`,
            onClick: press,
            onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), press()),
            className: "plan-room",
          })}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={fill} fillOpacity={marked[r.id] === "found" ? 0.18 : 1} />
          <text x={r.x + r.w / 2 + (r.id === "bath" ? 28 : 0)} y={r.y + r.h / 2 + (areas ? -4 : 12)} textAnchor="middle" fontFamily="Antonio, sans-serif" fontWeight="700" fontSize={small ? 34 : 44} fill="#111">
            {r.name}
          </text>
          {areas && (
            <text x={r.x + r.w / 2 + (r.id === "bath" ? 28 : 0)} y={r.y + r.h / 2 + 38} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize={small ? 26 : 30} fill="#555">
              {((r.w * r.h) / 10000).toFixed(1)} sq m
            </text>
          )}
        </g>
      );
    })}
    <g fill="none" stroke="#111" pointerEvents="none">
      <path d={OUTER} strokeWidth="22" strokeLinecap="square" />
      <path d={INNER} strokeWidth="13" />
      <path d={bathDoor ? BATH_WALL_WITH_DOOR : BATH_WALL} strokeWidth="13" />
      <path d={DOORS.join("")} strokeWidth="4" />
      {bathDoor && <path d={BATH_DOOR} strokeWidth="5" className={marked.bath === "found" ? "plan-draw" : ""} stroke={marked.bath === "found" ? "#EB4025" : "#111"} />}
    </g>
    <g fill="none" pointerEvents="none">
      <path d={WINDOWS} stroke="#fff" strokeWidth="14" />
      <path d={WINDOWS} stroke="#111" strokeWidth="3" />
    </g>
    {dimensions && (
      <g stroke="#EB4025" strokeWidth="3" fontFamily="Inter, sans-serif" fontSize="30" pointerEvents="none">
        <path d="M0 -40H1000M0 -55V-25M500 -55V-25M1000 -55V-25M-40 0V800M-55 0H-25M-55 300H-25M-55 800H-25" fill="none" />
        <g fill="#b92c14" stroke="none" textAnchor="middle">
          <text x="250" y="-52">5.00 m</text>
          <text x="750" y="-52">5.00 m</text>
          <text transform="translate(-52 150) rotate(-90)">3.00 m</text>
          <text transform="translate(-52 550) rotate(-90)">5.00 m</text>
        </g>
      </g>
    )}
  </svg>
);

export default HousePlan;
