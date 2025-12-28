// components/ui/MessagePanel.tsx
import { useEffect } from "react";
import { CloseIcon } from "@/components/icons/CloseIcon";

type MessagePanelProps = {
  message: string;
  type?: "success" | "error" | "warning";
  onClose: () => void;
  duration?: number; 
};

export const MessagePanel = ({
  message,
  type = "success",
  onClose,
  duration = 2500, // valor por defecto: 2.5 segundos
}: MessagePanelProps) => {
  const baseStyles =
    "flex gap-5 justify-between items-center p-3 rounded w-full text-center mt-5 text-sm";
  const typeStyles = {
    success: "bg-green-500 text-white",
    error: "bg-red-400 text-white",
    warning: "bg-yellow-500 text-black",
  };

  // ⏱ efecto para autocierre
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className={`${baseStyles} ${typeStyles[type]}`}>
      <span>{message}</span>
      <CloseIcon
        onClick={onClose}
        className="size-6 hover:cursor-pointer"
        aria-label="Cerrar mensaje"
      />
    </div>
  );
};

