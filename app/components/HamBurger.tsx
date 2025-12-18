import { Dispatch, SetStateAction, useState } from "react";
interface ham{
     isOpen:boolean,
     setIsOpen:Dispatch<SetStateAction<boolean>>

    
}
export default function Hamburger({isOpen,setIsOpen}:ham) {
  

  return (
    <button
      onClick={() =>setIsOpen(!isOpen) }
      className="flex flex-col justify-center items-center w-12 h-12 relative gap-2 focus:outline-none"
    >
      {/* Top bar */}
      <span
        className={`block h-1 w-8 bg-primary rounded transition-all duration-300 ease-in-out ${
          isOpen ? "rotate-45 translate-y-3" : ""
        }`}
      ></span>

      {/* Middle bar */}
      <span
        className={`block h-1 w-8 bg-primary rounded transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-0" : ""
        }`}
      ></span>

      {/* Bottom bar */}
      <span
        className={`block h-1 w-8 bg-primary rounded transition-all duration-300 ease-in-out ${
          isOpen ? "-rotate-45 -translate-y-3" : ""
        }`}
      ></span>
    </button>
  );
}
