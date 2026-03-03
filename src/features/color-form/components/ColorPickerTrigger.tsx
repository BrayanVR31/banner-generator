import { MdOutlinePalette } from "react-icons/md";
import ButtonOption from "@/components/common/ButtonOption";
import { useModal } from "@/components/common/modal/modal-context";

export default function ColorPickerTrigger() {
  const { setIsVisible } = useModal();
  return (
    <ButtonOption theme="color-palette" handleClick={() => setIsVisible(true)}>
      <MdOutlinePalette />
    </ButtonOption>
  );
}
