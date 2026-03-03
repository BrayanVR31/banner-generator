import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
  Field,
  Input,
  Label,
} from "@headlessui/react";
import { useState } from "preact/hooks";
import { IoCreateOutline } from "react-icons/io5";
import ButtonOption from "@/components/common/ButtonOption";
import { useBannerStore } from "@/store/bannerStore";
import type { SubmitEventHandler } from "preact";

export default function DesignForm() {
  const [isOpen, setIsOpen] = useState(false);
  // Global state selectors
  const writeTitle = useBannerStore((state) => state.writeTitle);
  const updateCeremony = useBannerStore((state) => state.updateCeremony);
  const setAuthorCeremony = useBannerStore((state) => state.setAuthorCeremony);
  const title = useBannerStore((state) => state.design.title);
  const ceremony = useBannerStore((state) => state.design.ceremonyCategory);
  const author = useBannerStore((state) => state.design.authorCeremony);
  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    // Get all form field on primitive values
    const title = data.get("title") && data.get("title")!.toString();
    const ceremony = data.get("ceremony") && data.get("ceremony")!.toString();
    const author = data.get("author") && data.get("author")!.toString();
    // Updating global state
    writeTitle(title ?? "");
    updateCeremony(ceremony ?? "");
    setAuthorCeremony(author ?? "");
    setIsOpen(false);
  };
  return (
    <>
      <ButtonOption theme="info" handleClick={() => setIsOpen(true)}>
        <IoCreateOutline />
      </ButtonOption>

      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        transition
        className="relative z-50 focus:outline-none"
      >
        <div className="fixed inset-0 bg-neutral-900/85 backdrop-blur-xs transition-opacity duration-300 ease-out data-closed:opacity-0" />

        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          <DialogPanel
            transition
            className="max-w-lg space-y-4 border bg-white p-12 shadow-xl duration-300 ease-out data-closed:scale-85 data-closed:opacity-0 rounded-md"
          >
            <DialogTitle className="font-bold text-xl">
              Personaliza tu banner
            </DialogTitle>
            <Description className="text-gray-600">
              Todos los cambios que realices ser verán reflejados en el diseño
              principal.
            </Description>
            <form id="design-form" onSubmit={handleSubmit}>
              <Field className="mb-6">
                <Label className="text-sm/6 font-medium text-neutral-800">
                  Título
                </Label>
                <Description className="text-sm/6 text-neutral-800/80">
                  Escribe un nombre para el título principal.
                </Description>
                <Input
                  defaultValue={title}
                  name="title"
                  className="mt-3 block w-full rounded-lg border border-gray-400 bg-white/5 px-3 py-1.5 text-sm/6 text-neutral-800 focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-blue-600/80"
                />
              </Field>
              <Field className="mb-6">
                <Label className="text-sm/6 font-medium text-neutral-800">
                  Ceremonia
                </Label>
                <Description className="text-sm/6 text-neutral-800/80">
                  Escribe el nombre de la ceremonia.
                </Description>
                <Input
                  defaultValue={ceremony}
                  name="ceremony"
                  className="mt-3 block w-full rounded-lg border border-gray-400 bg-white/5 px-3 py-1.5 text-sm/6 text-neutral-800 focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-blue-600/80"
                />
              </Field>
              <Field>
                <Label className="text-sm/6 font-medium text-neutral-800">
                  Oficiante
                </Label>
                <Description className="text-sm/6 text-neutral-800/80">
                  Escribe el nombre de la persona encargada de oficiar la
                  celebración.
                </Description>
                <Input
                  defaultValue={author}
                  name="author"
                  className="mt-3 block w-full rounded-lg border border-gray-400 bg-white/5 px-3 py-1.5 text-sm/6 text-neutral-800 focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-blue-600/80"
                />
              </Field>
            </form>
            <div className="flex gap-4">
              <button
                className="bg-neutral-600 hover:bg-neutral-600/80 transition-all duration-400 text-white text-base py-2 px-4 cursor-pointer rounded-sm"
                onClick={() => setIsOpen(false)}
              >
                Cancelar
              </button>
              <button
                form="design-form"
                type="submit"
                className="bg-blue-600 hover:bg-blue-600/80 transition-all duration-400 text-white text-base py-2 px-4 cursor-pointer rounded-sm"
              >
                Actualizar
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
