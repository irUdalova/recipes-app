import React from "react";

type LikeButtonVariant = "default" | "liked";

type LikeButtonSize = "default" | "lg";

const baseStyles =
  "inline-flex items-center cursor-pointer justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 " +
  "disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

const variantStyles: Record<LikeButtonVariant, string> = {
  default: "bg-gray-600 text-primary-foreground hover:bg-gray-700",
  liked:
    "bg-emerald-600 text-white hover:bg-emerald-700 focus-visible:ring-emerald-300",
};

const sizeStyles: Record<LikeButtonSize, string> = {
  default: "h-10 px-4 py-2",
  lg: "h-11 px-8 rounded-md",
};

export interface LikeButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLiked: boolean;
  variant?: LikeButtonVariant;
  size?: LikeButtonSize;
}

export const LikeButton = React.forwardRef<HTMLButtonElement, LikeButtonProps>(
  function LikeButton(
    {
      size = "default",
      className = "",
      type = "button",
      isLiked = false,
      ...props
    },
    ref,
  ) {
    const variant = isLiked ? "liked" : "default";
    return (
      <button
        ref={ref}
        type={type}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill={isLiked ? "currentColor" : "none"}
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
        </svg>
      </button>
    );
  },
);
