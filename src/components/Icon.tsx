type IconProps = {
  name: string;
  className?: string;
  filled?: boolean;
  size?: string;
};

export function Icon({
  name,
  className = "",
  filled = false,
  size = "18",
}: IconProps) {
  return (
    <span
      className={`material-symbols-outlined inline-block ${className}`}
      style={{
        fontVariationSettings: filled ? "'FILL' 1" : "'FILL' 0",
        fontSize: `${size}px`,
        lineHeight: 1, // optional, avoids extra spacing
        display: "inline-block", // ensures size applies correctly
      }}
    >
      {name}
    </span>
  );
}
