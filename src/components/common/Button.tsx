import type { ButtonHTMLAttributes } from "preact";
import type { PropsWithChildren } from "preact/compat";

type Theme = "primary" | "info";

const buttonThemes: Record<Theme, string> = {
  primary: "bg-blue-600 hover:bg-blue-600/80 text-white",
  info: "bg-neutral-600 hover:bg-neutral-600/80 text-white",
};

interface ButtonProps {
  theme?: Theme;
}

export default function Button({
  children,
  theme = "primary",
  ...props
}: PropsWithChildren<ButtonProps & ButtonHTMLAttributes<HTMLButtonElement>>) {
  return (
    <button
      form="design-form"
      type="submit"
      className={`${buttonThemes[theme]} transition-all duration-400 text-base py-2 px-4 cursor-pointer rounded-sm`}
      {...props}
    >
      children
    </button>
  );
}
