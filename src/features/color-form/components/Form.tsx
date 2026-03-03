import { useBannerStore } from "@/store/bannerStore";
import { Description, Field, Input, Label } from "@headlessui/react";
import type { SubmitEventHandler } from "preact";

export default function Form() {
  const overlay = useBannerStore((state) => state.design.overlayColor);
  const presentation = useBannerStore((state) => state.design.frontColor);
  const text = useBannerStore((state) => state.design.textColor);
  const primary = useBannerStore((state) => state.design.foregroundColor);
  const setColorPalette = useBannerStore((state) => state.setColorPalette);
  const handleForm: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const overlay =
      data.get("overlay-color") && data.get("overlay-color")!.toString();
    const front =
      data.get("front-color") && data.get("front-color")!.toString();
    const text = data.get("text-color") && data.get("text-color")!.toString();
    const primary =
      data.get("primary-color") && data.get("primary-color")!.toString();
    setColorPalette({
      overlayColor: overlay ?? undefined,
      frontColor: front ?? undefined,
      textColor: text ?? undefined,
      foregroundColor: primary ?? undefined,
    });
  };
  return (
    <form id="color-form" onSubmit={handleForm}>
      <Field className="mb-6">
        <Input
          type="color"
          defaultValue={overlay}
          name="overlay-color"
          className="color-picker"
        />
        <Label className="text-sm/6 font-medium text-neutral-800 ml-2">
          Color de fondo
        </Label>
      </Field>
      <Field className="mb-6">
        <Input
          type="color"
          defaultValue={presentation}
          name="front-color"
          className="color-picker"
        />
        <Label className="text-sm/6 font-medium text-neutral-800 ml-2">
          Color de presentación
        </Label>
      </Field>
      <Field className="mb-6">
        <Input
          type="color"
          defaultValue={text}
          name="text-color"
          className="color-picker"
        />
        <Label className="text-sm/6 font-medium text-neutral-800 ml-2">
          Color de texto
        </Label>
      </Field>
      <Field className="mb-6">
        <Input
          type="color"
          defaultValue={primary}
          name="primary-color"
          className="color-picker"
        />
        <Label className="text-sm/6 font-medium text-neutral-800 ml-2">
          Color de principal
        </Label>
      </Field>
    </form>
  );
}
