import type { PropsWithChildren } from "preact/compat";

type ThemeVariant = "info" | "primary" | "color-palette";

interface ButtonOptionProps {
  handleClick: () => void;
  theme?: ThemeVariant;
}

const defaultButton: Record<ThemeVariant, string> = {
  primary: "bg-blue-600 hover:bg-blue-600/80 text-white",
  info: "bg-neutral-600 hover:bg-neutral-600/80 text-white",
  "color-palette": "bg-pink-500 hover:bg-pink-500 text-white",
};

export default function ButtonOption({
  children,
  handleClick,
  theme = "primary",
}: PropsWithChildren<ButtonOptionProps>) {
  return (
    <button
      onClick={handleClick}
      className={`w-16 h-16 rounded-full flex justify-center items-center text-2xl cursor-pointer border-2 shadow-xl transition-all duration-300 ${defaultButton[theme]}`}
    >
      {children}
    </button>
  );
}
