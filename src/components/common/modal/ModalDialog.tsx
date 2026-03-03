import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import type { PropsWithChildren, ReactNode } from "preact/compat";
import { useModal } from "./modal-context";

interface ModalDialogProps {
  header?: {
    title: string;
    description?: string;
  };
  footer: ReactNode;
}

export default function ModalDialog({
  children,
  header,
  footer,
}: PropsWithChildren<ModalDialogProps>) {
  const { isVisible, setIsVisible } = useModal();
  return (
    <Dialog
      open={isVisible}
      onClose={() => setIsVisible(false)}
      transition
      className="relative z-50 focus:outline-none"
    >
      <div className="fixed inset-0 bg-neutral-900/85 backdrop-blur-xs transition-opacity duration-300 ease-out data-closed:opacity-0" />

      <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
        <DialogPanel
          transition
          className="max-w-lg space-y-4 border bg-white p-12 shadow-xl duration-300 ease-out data-closed:scale-85 data-closed:opacity-0 rounded-md"
        >
          {header && (
            <>
              <DialogTitle className="font-bold text-xl">
                {header.title}
              </DialogTitle>
              {header.description && (
                <Description className="text-gray-600">
                  {header.description}
                </Description>
              )}
            </>
          )}

          {children}
          <div className="flex gap-4">{footer}</div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
