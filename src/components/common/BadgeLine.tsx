interface BadgeLineProps {
  color: string;
}

export default function BadgeLine({ color }: BadgeLineProps) {
  return (
    <span
      style={{ "--badge-color": color }}
      className="flex-1 h-px badge-gradient"
    />
  );
}
