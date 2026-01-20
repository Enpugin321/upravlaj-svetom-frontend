import React from "react";

interface VectorIconProps {
  colorHex: string;
  width?: number;
  height?: number;
  className?: string;
  ariaHidden?: boolean;
}

export const VectorIcon: React.FC<VectorIconProps> = ({
  colorHex,
  width = 20,
  height = 20,
  className,
  ariaHidden = true,
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 9 17"
      width={width}
      height={height}
      className={className}
      aria-hidden={ariaHidden}
      role={ariaHidden ? "presentation" : "img"}
    >
      <path
        d="M0.500123 0.500053L1.43589 3.72636C1.43589 3.72636 1.44986 3.77291 1.45917 3.79619C1.94335 5.08113 2.95826 6.09138 4.23854 6.57556C4.26182 6.58487 4.2851 6.58953 4.30837 6.59884L7.48751 7.3783C8.15325 7.56918 8.15325 8.82688 7.48751 9.01775L4.30837 9.79721C4.30837 9.79721 4.26182 9.81118 4.23854 9.82049C2.9536 10.3047 1.94335 11.3196 1.45917 12.5999C1.44986 12.6231 1.4452 12.6464 1.43589 12.6697L0.500122 15.896"
        stroke={colorHex}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
};




