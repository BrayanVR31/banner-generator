type CornerDirection =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

interface PhotoCornerProps {
  direction?: CornerDirection;
  positionGutter: string;
  color: string;
}

export default function PhotoCorner({
  direction = "top-left",
  positionGutter,
  color,
}: PhotoCornerProps) {
  const cornerPosition: Record<CornerDirection, {}> = {
    "top-right": {
      top: positionGutter,
      right: positionGutter,
      transform: "rotate(90deg)",
    },
    "top-left": {
      top: positionGutter,
      left: positionGutter,
    },
    "bottom-left": {
      bottom: positionGutter,
      left: positionGutter,
      transform: "rotate(-90deg)",
    },
    "bottom-right": {
      bottom: positionGutter,
      right: positionGutter,
      transform: "rotate(180deg)",
    },
  };

  return (
    <div
      style={{ ...cornerPosition[direction], borderColor: color }}
      className="absolute z-1 w-10 h-10 border-l-2 border-t-2 opacity-50"
    />
  );
}
