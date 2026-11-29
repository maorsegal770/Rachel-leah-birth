import React from "react";

/**
 * Wavy edge between two sections. Place it at the bottom of a section;
 * `className` sets the fill through text color (the NEXT section's color).
 */
export default function Wave({ className = "text-background", flip = false }) {
  return (
    <div className={`${className} leading-[0]`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className={`block w-full h-10 md:h-16 ${flip ? "-scale-x-100" : ""}`}
      >
        <path fill="currentColor" d="M0,52 C180,92 360,12 600,38 C840,64 1020,96 1260,52 C1350,36 1400,30 1440,34 L1440,90 L0,90 Z" />
      </svg>
    </div>
  );
}
