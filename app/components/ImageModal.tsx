"use client";

import { FC, useRef, useEffect,useState } from "react";
import { IoClose } from "react-icons/io5";

interface ImageModalProps {
  imageUrl: string;
  isOpen: boolean;
  onClose: () => void;
}

const ImageModal: FC<ImageModalProps> = ({ imageUrl, isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [isVisible,setIsVisible]=useState(true);
  // useEffect event 
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  // Close modal if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 center-flex bg-black">
      {/* Close button at top-right of viewport */}
      <button
        onClick={onClose}
        className={`fixed top-4 right-4 text-white text-3xl hover:text-gray-300 z-60 ${isVisible?"opacity-100 transform translate-y-2":"opacity-0 -translate-y-4"} transition-all duration-500`}
      >
        <IoClose />
      </button>

      {/* Image container */}
      <div
        ref={modalRef}
        className="relative max-w-[90%] max-h-[90%]"
      >
       <img
  src={imageUrl}
  alt="Modal"
  className={`max-w-full max-h-full rounded shadow-lg transform transition-all duration-700 ${
    isVisible
      ? "opacity-100 scale-100 -translate-y-0"
      : "opacity-0 scale-95 translate-y-2"
  }`}
/>

      </div>
    </div>
  );
};

export default ImageModal;
