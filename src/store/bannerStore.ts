import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface BannerDesign {
  title: string;
  authorCeremony: string;
  ceremonyCategory: string;
  image: string | null;
  overlayColor: string;
  frontColor: string;
  foregroundColor: string;
  textColor: string;
}

interface Colors extends Pick<
  BannerDesign,
  "frontColor" | "overlayColor" | "foregroundColor" | "textColor"
> {}

interface BannerState {
  design: BannerDesign;
  writeTitle: (title: string) => void;
  updateCeremony: (ceremony: string) => void;
  setAuthorCeremony: (author: string) => void;
  setColorPalette: (colors: Partial<Colors>) => void;
}

const defaultDesign: BannerDesign = {
  authorCeremony: "Encargado de la ceremonia",
  ceremonyCategory: "Nombre de la ceremonia",
  image: null,
  title: "Título de banner",
  frontColor: "#2F5249",
  overlayColor: "#123524",
  foregroundColor: "#FFCF50",
  textColor: "#FFF",
};

export const useBannerStore = create<BannerState>()(
  persist(
    (set) => ({
      design: defaultDesign,
      writeTitle: (title) =>
        set((state) => ({ design: { ...state.design, title } })),
      updateCeremony: (ceremonyCategory) =>
        set((state) => ({ design: { ...state.design, ceremonyCategory } })),
      setAuthorCeremony: (authorCeremony) =>
        set((state) => ({ design: { ...state.design, authorCeremony } })),
      setColorPalette: (colors) =>
        set((state) => {
          const {
            frontColor = state.design.frontColor,
            foregroundColor = state.design.foregroundColor,
            overlayColor = state.design.overlayColor,
            textColor = state.design.textColor,
          } = colors;
          return {
            design: {
              ...state.design,
              frontColor,
              foregroundColor,
              overlayColor,
              textColor,
            },
          };
        }),
    }),
    {
      name: "banner-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ design: state.design }),
    },
  ),
);
