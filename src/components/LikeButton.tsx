import React from "react";
import { Icon } from "./Icon";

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
  showText?: boolean;
}

export const LikeButton = React.forwardRef<HTMLButtonElement, LikeButtonProps>(
  function LikeButton(
    {
      size = "default",
      className = "",
      type = "button",
      isLiked = false,
      showText = false,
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
        <Icon name="favorite" className="text-white" filled={isLiked} />
        {showText ? (
          <span className="px-1 text-white">
            {isLiked ? "Added to My Cookbook" : "Add to My Cookbook"}
          </span>
        ) : (
          ""
        )}
      </button>
    );
  },
);
