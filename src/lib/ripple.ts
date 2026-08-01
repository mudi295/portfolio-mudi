import type { MouseEvent } from "react";

/**
 * Spawns a self-removing ripple dot at the pointer position.
 * Attach to onMouseDown/onPointerDown of any element with
 * `relative overflow-hidden` (e.g. .btn-primary, .btn-ghost, filter pills).
 */
export function spawnRipple(e: MouseEvent<HTMLElement>) {
  const target = e.currentTarget;
  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 1.4;
  const dot = document.createElement("span");
  dot.className = "ripple-dot";
  dot.style.width = `${size}px`;
  dot.style.height = `${size}px`;
  dot.style.left = `${e.clientX - rect.left - size / 2}px`;
  dot.style.top = `${e.clientY - rect.top - size / 2}px`;
  target.appendChild(dot);
  dot.addEventListener("animationend", () => dot.remove());
}
