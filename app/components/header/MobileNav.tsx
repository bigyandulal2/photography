"use client";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useState,useEffect } from "react";
import SignupForm from "./SignupForm";
import LoginForm from "./LoginForm";

interface MobileNavProps {
  isOpen: boolean,
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>


}

export default function MobileNav({ isOpen,setIsOpen }: MobileNavProps) {
  const [openDropdown, setOpenDropdown] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false); // close menu on large screens
      }
    };

    // Attach the resize event
    window.addEventListener("resize", handleResize);

    // Call it once on mount to handle initial window size
    handleResize();

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <div
      className={`
        fixed top-0 left-0 h-screen w-[280px] bg-white shadow-xl lg:hidden
        transform transition-transform duration-500
        ease-[cubic-bezier(0.4,0,0.2,1)]
        z-50
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      <nav className="mt-5">
        <ul className="flex flex-col">

          {/* IMAGES */}
          <li>
            <button
              onClick={() => setOpenDropdown(prev => !prev)}
              className="flex-center-between w-full  px-4 py-3 font-bold cursor-pointer"
            >
              IMAGES
              <RiArrowDropDownLine
                size={24}
                className={`transition-transform duration-300 ${
                  openDropdown ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Animated Dropdown */}
            <div
              className={`overflow-hidden transition-all duration-700 ${
                openDropdown ? " max-h-60 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
           <ul className="bg-black/10 font-bold cursor-pointer [&>li]:px-4 [&>li]:py-2 [&>li]:border-b [&>li]:border-outline">
           <li>Vectors</li>
          <li>Offset Images</li>
          <li>Photos</li>
          <li>Curated Collections</li>
</ul>

            </div>
          </li>

          {/* Other Links */}
          {["VIDEOS", "ILLUSTRATIONS", "EDITORIAL", "PRICING"].map(item => (
            <li
              key={item}
              className="px-4 py-3 border-t border-outline border-b   cursor-pointer font-bold"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2 mt-4">
        <div className="bg-primary btn mx-4 center-flex px-8 py-2 hover:opacity-80" ><LoginForm color="text-white" text="text-white"/></div>
        <div className=" btn border border-outline border-1 mx-4 hover:bg-primary hover:border-primary center-flex group px-8 py-2 "><SignupForm color={"text-primary"} text={"text-black"}/></div>
        

        </div>
      
      </nav>
    </div>
  );
}
