import { X } from "lucide-react";
import { CardLayoutProps } from "../libs/Index";
import useHandleOpen from "../hooks/use-handle-open";

const CardLayout = ({ children, id, className }: CardLayoutProps) => {
  const { handleOpen, isOpen } = useHandleOpen();

  return (
    <div id={id} className={` ${className}`}>
      {children}

      <button
        onClick={() =>
          handleOpen(
            isOpen.name === "about-card" ? "about-card" : "contact-card",
          )
        }
        className="absolute right-1 top-1 cursor-pointer"
      >
        <X className="sm:size-7.5 xl:size-6.5 size-6 rounded-full stroke-1" />
      </button>
    </div>
  );
};

export default CardLayout;
