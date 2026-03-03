import IntroBanner from "@/components/IntroBanner";
import IntroContent from "./components/IntroContent";
import { LuCloudDownload } from "react-icons/lu";
import { IoCreateOutline } from "react-icons/io5";
import { MdOutlinePalette } from "react-icons/md";
import { useCallback, useRef } from "preact/hooks";
import { toJpeg } from "html-to-image";
import ButtonOption from "@/components/common/ButtonOption";
import DesignForm from "@/features/banner-form/DesignForm";
import ColorPicker from "@/features/color-form/ColorPicker";

/***
  Tiempo ordinario:
  ----- Intro banner
  |  content: "#2F5249"
  |  overlay: "#123524"
  |  primary: "#FFCF50"
  ----- Intro content
  |   primary: "#FFF"
  |   secondary: "#FFCF50"
 */

export function App() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const handleDownloadBanner = useCallback(() => {
    if (!bannerRef.current) return;
    toJpeg(bannerRef.current, {
      cacheBust: true,
      canvasWidth: 1920,
      canvasHeight: 1080,
      pixelRatio: 1,
    }).then((dataUrl) => {
      const link = document.createElement("a");
      link.download = "intro-banner.jpeg";
      link.href = dataUrl;
      link.click();
    });
  }, [bannerRef]);
  return (
    <div className="relative">
      <div ref={bannerRef} className="w-full min-h-dvh h-dvh relative">
        <IntroBanner
          title="Celebración Eucarística"
          subtitle="II Domingo de Cuaresma"
          background={{
            content: "#533E85",
            overlay: "#21094E",
            primary: "#FFCF50",
          }}
        >
          <IntroContent
            color={{ primary: "#FFF", secondary: "#FFCF50" }}
            author="P. Rogelio Lazaro Rodriguez"
            role="Párroco de Parroquia de Ntra. Sr. de Guadalupe en Puebla."
          />
        </IntroBanner>
      </div>
      <div className="absolute flex gap-4 bottom-4 z-10 left-1/2 -translate-x-1/2">
        <DesignForm />
        <ColorPicker />
        <ButtonOption handleClick={handleDownloadBanner}>
          <LuCloudDownload />
        </ButtonOption>
      </div>
    </div>
  );
}
