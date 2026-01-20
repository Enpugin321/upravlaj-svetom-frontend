import React from "react";

interface ShortArrowIconProps {
  colorHex: string;
  width?: number;
  height?: number;
  className?: string;
  ariaHidden?: boolean;
}

export const ShortArrowIcon: React.FC<ShortArrowIconProps> = ({
  colorHex,
  width = 21,
  height = 17,
  className,
  ariaHidden = true,
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 21 17"
      width={width}
      height={height}
      className={className}
      aria-hidden={ariaHidden}
      role={ariaHidden ? "presentation" : "img"}
      fill="none"
    >
      <path
        d="M0.5 7.69775C0.223858 7.69775 0 7.92161 0 8.19775C0 8.4739 0.223858 8.69775 0.5 8.69775V8.19775V7.69775ZM0.5 8.19775V8.69775H20.0133V8.19775V7.69775H0.5V8.19775Z"
        fill={colorHex}
      />
      <path
        d="M13.0133 0.500053L13.9491 3.72636C13.9491 3.72636 13.963 3.77291 13.9724 3.79619C14.4565 5.08113 15.4714 6.09138 16.7517 6.57556C16.775 6.58487 16.7983 6.58953 16.8216 6.59884L20.0007 7.3783C20.6664 7.56918 20.6664 8.82688 20.0007 9.01775L16.8216 9.79721C16.8216 9.79721 16.775 9.81118 16.7517 9.82049C15.4668 10.3047 14.4565 11.3196 13.9724 12.5999C13.963 12.6231 13.9584 12.6464 13.9491 12.6697L13.0133 15.896"
        stroke={colorHex}
        strokeLinecap="round"
      />
    </svg>
  );
};




