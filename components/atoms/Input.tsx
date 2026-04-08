'use client'

import React from "react";

type Props = {
  placeholder?: string;
  icon?: React.ReactNode;
  iconPosition?: "start" | "end";
  value?: string;
  onChange?: (value: string) => void;
  onEnter?: () => void;
};

export default function Input({
  placeholder,
  icon,
  iconPosition = "end",
  value,
  onChange,
  onEnter,
}: Props) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onEnter) {
      onEnter();
    }
  };

  return (
    <div className="flex justify-between gap-2 has-[input:focus-within]:outline-2 has-[input:focus-within]:outline-amber-600 w-full outline-2 outline-amber-600/20 px-4 py-2 rounded-lg bg-white">
      
      {icon && iconPosition === "start" && icon}

      <input
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="focus:outline-none w-full"
        onKeyDown={handleKeyDown}
      />

      {icon && iconPosition === "end" && icon}
    </div>
  );
}