"use client";

import { useEffect, useRef, useState } from "react";

export interface CompassNavItem {
  id: string;
  label: string;
}

interface CompassNavProps {
  items: CompassNavItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}

export function CompassNav({ items, activeId, onChange, className = "" }: CompassNavProps) {
  const [activeIndex, setActiveIndex] = useState(() => Math.max(0, items.findIndex((item) => item.id === activeId)));
  const wheelDelta = useRef(0);
  const wheelLocked = useRef(false);

  useEffect(() => {
    const index = items.findIndex((item) => item.id === activeId);
    if (index >= 0) setActiveIndex(index);
  }, [activeId, items]);

  const selectIndex = (nextIndex: number) => {
    if (!items.length) return;
    const clamped = Math.max(0, Math.min(items.length - 1, nextIndex));
    setActiveIndex(clamped);
    onChange(items[clamped].id);
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (wheelLocked.current) return;
    wheelDelta.current += event.deltaY;
    if (Math.abs(wheelDelta.current) < 18) return;

    const direction = wheelDelta.current > 0 ? 1 : -1;
    wheelDelta.current = 0;
    wheelLocked.current = true;
    selectIndex(activeIndex + direction);
    window.setTimeout(() => { wheelLocked.current = false; }, 220);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      selectIndex(activeIndex + 1);
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      selectIndex(activeIndex - 1);
    }
  };

  return (
    <div
      role="listbox"
      aria-label="Section navigation"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onWheel={handleWheel}
      className={`compass-nav-mask relative h-[430px] w-full overflow-hidden outline-none ${className}`}
    >
      <div className="absolute left-1/2 top-1/2 h-px w-9 -translate-x-1/2 -translate-y-1/2 bg-border" />
      {items.map((item, index) => {
        const distance = index - activeIndex;
        const absoluteDistance = Math.abs(distance);
        const y = distance * 58;
        const x = absoluteDistance === 0 ? 0 : -Math.pow(absoluteDistance, 1.25) * 12;
        const scale = absoluteDistance === 0 ? 1 : Math.max(0.72, 1 - absoluteDistance * 0.09);
        const opacity = absoluteDistance === 0 ? 1 : absoluteDistance === 1 ? 0.5 : absoluteDistance === 2 ? 0.24 : 0;
        const rotateX = distance * -5;

        return (
          <button
            key={item.id}
            type="button"
            role="option"
            aria-selected={index === activeIndex}
            onClick={() => selectIndex(index)}
            tabIndex={index === activeIndex ? 0 : -1}
            className="compass-nav-item absolute left-1/2 top-1/2 block max-w-[190px] whitespace-nowrap px-3 py-2 text-[11px] leading-none text-foreground transition-[transform,opacity,color] duration-300 ease-out"
            style={{
              transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale}) rotateX(${rotateX}deg)`,
              opacity,
              pointerEvents: opacity === 0 ? "none" : "auto",
              fontWeight: index === activeIndex ? 650 : 400,
              fontSize: index === activeIndex ? "13px" : "11px",
            }}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
