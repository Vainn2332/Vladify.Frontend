import { type LucideIcon } from "lucide-react";

const ICON_SIZES = {
  sm: "h-3 w-3 sm:h-4 sm:w-4",
  md: "h-4 w-4 sm:h-5 sm:w-5",
  lg: "h-6 w-6 sm:h-8 sm:w-8",
} as const;

interface IconButtonProps extends React.ComponentProps<"button"> {
  icon: LucideIcon;
  className?: string;
  size?: "sm" | "md" | "lg";
  isFilled?: boolean;
}

export function IconButton({
  icon: Icon,
  size = "md",
  isFilled = false,
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      className={`flex cursor-pointer items-center justify-center ${className ?? ""}`}
      {...props}
    >
      <Icon
        className={`${isFilled ? "fill-current" : ""} ${ICON_SIZES[size]}`}
      />
    </button>
  );
}
