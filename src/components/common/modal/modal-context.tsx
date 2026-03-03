import { createContext } from "preact";
import {
  useContext,
  useState,
  type Dispatch,
  type PropsWithChildren,
  type SetStateAction,
} from "preact/compat";

interface ModalContextState {
  isVisible: boolean;
  setIsVisible: Dispatch<SetStateAction<boolean>>;
}

const defaultModalValue: ModalContextState = {
  isVisible: false,
  setIsVisible: () => null,
};

const ModalContext = createContext<ModalContextState>(defaultModalValue);

export default function ModalProvider({ children }: PropsWithChildren) {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <ModalContext.Provider value={{ isVisible, setIsVisible }}>
      {children}
    </ModalContext.Provider>
  );
}

export const useModal = () => {
  const modalContext = useContext(ModalContext);
  if (!modalContext)
    throw new Error("useModal context must be wrapped into a ModalProvider.");
  return modalContext;
};
