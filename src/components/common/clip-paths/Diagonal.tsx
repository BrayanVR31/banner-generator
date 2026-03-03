interface DiagonalProps {
  bottomColor: string;
  rightColor: string;
}

export default function Diagonal({ bottomColor, rightColor }: DiagonalProps) {
  return (
    <div
      style={{
        "--bottom-gradient": bottomColor,
        "--right-gradient": rightColor,
      }}
      className="absolute inset-0 pointer-events-none before:content-[''] diagonal-container before:absolute"
    />
  );
}
