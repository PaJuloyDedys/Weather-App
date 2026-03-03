import { type ReactNode } from "react";
import CheckIcon from "../images/icon-checkmark.svg";

type ButtonProps = {
  children: ReactNode;
  type: "button" | "dropdown";
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean; // for dropdown: shows checkmark and highlight
};

export default function Button({
  children,
  type,
  onClick,
  disabled,
  active,
}: ButtonProps) {
  if (type === "button") {
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className="flex items-center justify-between rounded-lg bg-(--blue-color-1) px-8 py-2 transition delay-75 hover:bg-(--blue-color-2) focus:bg-(--blue-color-2) focus:ring-offset-0 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 max-lg:h-12 max-md:flex max-md:w-full max-md:justify-center max-md:text-2xl"
      >
        {children}
      </button>
    );
  }

  if (type === "dropdown") {
    return (
      <button
        onClick={onClick}
        className={`flex items-center justify-between ${active ? "bg-(--neutral-6)" : ""} rounded-lg px-1.5 py-1.5 font-(family-name:--font-bricolage) transition delay-75 hover:bg-(--neutral-6) focus:bg-(--neutral-6) focus:ring-0 focus:ring-offset-1 focus:outline-none`}
      >
        <span>{children}</span>
        <img src={CheckIcon} className={active ? "" : "hidden"} alt="" />
      </button>
    );
  }
}
