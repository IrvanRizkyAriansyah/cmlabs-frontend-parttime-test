import React from "react";

type Props = {
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  disabled?: boolean;
};

export default function Button({
  onClick,
  children,
  variant = "primary",
  disabled = false,
}: Props) {
  const baseClasses =
    "px-4 py-2 rounded-lg font-semibold transition-colors duration-300";

  let variantClasses = "";

  switch (variant) {
    case "primary":
      variantClasses = disabled
        ? "bg-orange-300 text-white cursor-not-allowed"
        : "bg-orange-500 text-white hover:bg-orange-500 cursor-pointer";
      break;
    case "outline":
      variantClasses = disabled
        ? "border border-amber-300 text-amber-400 cursor-not-allowed"
        : "border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white cursor-pointer";
      break;
    default:
      variantClasses = disabled
        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
        : "bg-gray-200 text-black cursor-pointer";
  }

  return (
    <button
      onClick={disabled ? undefined : onClick} // cegah klik saat disable
      className={`${baseClasses} ${variantClasses}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
}