import { X } from "lucide-react";
import { CardLayoutProps } from "../libs/Index";
import useHandleOpen from "../hooks/use-handle-open";

// Bingkai kartu About / Contact. Awalnya tersembunyi, dimunculkan oleh useAnimateCard.
const CardLayout = ({ children, id, className = "" }: CardLayoutProps) => {
  const { handleOpen, isOpen } = useHandleOpen();

  return (
    <div
      id={id}
      style={{
        opacity: 0,
        visibility: "hidden",
        transform: "translateY(40px)",
      }}
      className={`GT-america card-info border-primary absolute bottom-0 right-0 w-full rounded-lg border p-4 uppercase tracking-wider shadow-sm md:p-5 ${className}`}
    >
      {children}

      <button
        onClick={() => handleOpen(isOpen.name)}
        aria-label="Close"
        className="absolute right-2 top-2 cursor-pointer"
      >
        <X className="size-5 stroke-1 md:size-6" />
      </button>
    </div>
  );
};

export default CardLayout;
