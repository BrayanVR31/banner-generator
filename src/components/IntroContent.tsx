import { useBannerStore } from "@/store/bannerStore";

interface IntroContentProps {
  author: string;
  color: {
    secondary: string;
    primary: string;
  };
  role?: string;
}

export default function IntroContent({
  author,
  color,
  role,
}: IntroContentProps) {
  const authorCeremony = useBannerStore((state) => state.design.authorCeremony);
  const foregroundColor = useBannerStore(
    (state) => state.design.foregroundColor,
  );
  const textColor = useBannerStore((state) => state.design.textColor);
  return (
    <div
      style={{ color: `rgb(from ${textColor} r g b / 0.50)` }}
      className="font-cinzel mt-6"
    >
      <span className="italic text-base tracking-wide">Preside:</span>
      <p
        style={{ color: foregroundColor }}
        className="font-bold tracking-wider text-lg mt-2"
      >
        {authorCeremony}
      </p>
      {role && <span className="italic text-base tracking-wide">{role}</span>}
    </div>
  );
}
