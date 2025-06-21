import { X } from "lucide-react";
import { CardLayoutProps } from "../libs/Index";
import useHandleOpen from "../hooks/use-handle-open";

const CardLayout = ({ children, id, className }: CardLayoutProps) => {
  const { handleOpen, isOpen } = useHandleOpen();

  return (
    <div
      id={id}
      className={`GT-america border-primary card-info relative inline-block h-fit space-y-2 rounded-lg border p-4 uppercase tracking-wider opacity-0 shadow-sm ${className}`}
    >
      {children}

      <button
        onClick={() =>
          handleOpen(
            isOpen.name === "about-card" ? "about-card" : "contact-card",
          )
        }
        className="absolute right-1 top-1 cursor-pointer"
      >
        <X className="size-6 rounded-full stroke-1" />
      </button>
    </div>
  );
};

export default CardLayout;
