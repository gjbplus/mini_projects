// components/ui/CopyButton.tsx
import { CopyIcon } from "@/components/icons/CopyIcon";

type CopyButtonProps = {
  value: string;              // texto a copiar
  onCopy: () => void;         // acción al copiar
};

export const CopyButton = ({ value, onCopy }: CopyButtonProps) => {
  const isDisabled = !value; // deshabilitado si el texto está vacío

  return (
    <button
      onClick={onCopy}
      aria-label="Copiar contraseña"
      disabled={isDisabled}
      className={`w-20 text-center flex justify-center items-center 
        ${isDisabled ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      <CopyIcon className="size-9 text-gray-400 hover:text-gray-600" />
    </button>
  );
};

