import ModalProvider, {
  useModal,
} from "@/components/common/modal/modal-context";
import Form from "./components/Form";
import ColorPickerTrigger from "./components/ColorPickerTrigger";
import ModalDialog from "@/components/common/modal/ModalDialog";

export default function ColorPicker() {
  return (
    <ModalProvider>
      <ColorPickerTrigger />
      <ModalDialog
        footer={<Footer />}
        header={{ title: "Personalizar colores" }}
      >
        <Form />
      </ModalDialog>
    </ModalProvider>
  );
}

function Footer() {
  const { setIsVisible } = useModal();
  return (
    <>
      <button
        className="bg-neutral-600 hover:bg-neutral-600/80 transition-all duration-400 text-white text-base py-2 px-4 cursor-pointer rounded-sm"
        onClick={() => setIsVisible(false)}
      >
        Cancelar
      </button>
      <button
        onClick={() => setIsVisible(false)}
        form="color-form"
        type="submit"
        className="bg-blue-600 hover:bg-blue-600/80 transition-all duration-400 text-white text-base py-2 px-4 cursor-pointer rounded-sm"
      >
        Actualizar
      </button>
    </>
  );
}
