"use client";

import React from "react";

interface ClownIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

const ClownIcon: React.FC<ClownIconProps> = ({ size = 24, ...props }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* মুখ */}
      <circle cx="32" cy="32" r="30" fill="#F7E8EC" stroke="none" />
      {/* লাল চুল (বাঁপাশে) */}
      <path
        d="M12 10C6 12 2 18 2 24C2 28 4 31 7 33"
        fill="#732C3F"
        stroke="none"
      />
      {/* লাল চুল (ডানপাশে) */}
      <path
        d="M52 10C58 12 62 18 62 24C62 28 60 31 57 33"
        fill="#732C3F"
        stroke="none"
      />
      {/* চোখ (বাঁপাশে) */}
      <ellipse
        cx="20"
        cy="28"
        rx="6"
        ry="8"
        fill="none"
        stroke="#C57C8A"
        strokeWidth="3"
      />
      <circle cx="20" cy="28" r="3" fill="#1A0B12" stroke="none" />
      {/* চোখ (ডানপাশে) */}
      <ellipse
        cx="44"
        cy="28"
        rx="6"
        ry="8"
        fill="none"
        stroke="#C57C8A"
        strokeWidth="3"
      />
      <circle cx="44" cy="28" r="3" fill="#1A0B12" stroke="none" />
      {/* লাল নাক */}
      <circle cx="32" cy="38" r="6" fill="#732C3F" stroke="none" />
      {/* লাল হাসি */}
      <path
        d="M16 46C16 46 24 56 32 56C40 56 48 46 48 46"
        stroke="#732C3F"
        strokeWidth="4"
        fill="none"
      />
    </svg>
  );
};

export default ClownIcon;
