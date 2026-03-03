import type { PropsWithChildren } from "preact/compat";
import introBanner from "@/assets/images/intro_banner.jpg";
import PhotoCorner from "./common/PhotoCorner";
import Diagonal from "./common/clip-paths/Diagonal";
import BadgeLine from "./common/BadgeLine";
import { useBannerStore } from "@/store/bannerStore";

interface IntroBannerProps {
  background: {
    overlay: string;
    content: string;
    primary: string;
  };
  title: string;
  subtitle: string;
}

export default function IntroBanner({
  background,
  title,
  subtitle,
  children,
}: PropsWithChildren<IntroBannerProps>) {
  const { primary } = background;
  const bannerTitle = useBannerStore((state) => state.design.title);
  const ceremony = useBannerStore((state) => state.design.ceremonyCategory);
  const overlay = useBannerStore((state) => state.design.overlayColor);
  const frontColor = useBannerStore((state) => state.design.frontColor);
  const textColor = useBannerStore((state) => state.design.textColor);
  const foregroundColor = useBannerStore(
    (state) => state.design.foregroundColor,
  );
  console.log({ bannerTitle });
  return (
    <article
      style={{
        backgroundColor: overlay,
      }}
      className="h-full w-full flex relative"
    >
      {/** Decorative items */}
      <PhotoCorner
        color={foregroundColor}
        direction="top-left"
        positionGutter="26px"
      />
      <PhotoCorner
        color={foregroundColor}
        direction="top-right"
        positionGutter="26px"
      />
      <PhotoCorner
        color={foregroundColor}
        direction="bottom-left"
        positionGutter="26px"
      />
      <PhotoCorner
        color={foregroundColor}
        direction="bottom-right"
        positionGutter="26px"
      />

      <div className="py-15 pl-15 pr-10 min-w-[37.5%] flex-0 z-1">
        <figure className="w-full h-full rounded-lg overflow-hidden">
          <img className="w-full h-full object-cover" src={introBanner} />
        </figure>
      </div>
      <Diagonal bottomColor={overlay} rightColor={frontColor} />
      <div className="w-full flex flex-col justify-center items-center z-1">
        <div className="w-[75%] mx-auto">
          <div className="flex items-center gap-6 mb-12">
            <BadgeLine color={foregroundColor} />
            <h4
              style={{ color: foregroundColor }}
              className="text-center opacity-75 text-lg tracking-wide font-cormorant uppercase"
            >
              Parroquia de Nuestra Señora de Guadalupe | Puebla
            </h4>
            <BadgeLine color={foregroundColor} />
          </div>
          <h2
            style={{ color: textColor }}
            class="font-playfair text-6xl italic font-medium text-gradient py-2"
          >
            {bannerTitle}
          </h2>
          <div className="flex gap-6 items-center w-full mt-8">
            <div
              className={`flex-1/2 h-0.5 bg-[${foregroundColor}] opacity-35`}
            />
            <div
              className={`min-w-3 h-3 flex-0 bg-[${foregroundColor}] rotate-45`}
            />
            <div
              className={`flex-1/2 h-0.5 bg-[${foregroundColor}] opacity-35`}
            />
          </div>
          <h3
            style={{
              backgroundColor: `rgb(from ${overlay} r g b / 0.7)`,
              color: foregroundColor,
            }}
            className={`bg-[${overlay}] font-cinzel w-full py-2 uppercase border-l-4 px-6 tracking-widest text-xl mt-6`}
          >
            {ceremony}
          </h3>
          {children}
        </div>
      </div>
    </article>
  );
}
