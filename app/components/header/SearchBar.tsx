"use client";
import { IoSearchOutline } from "react-icons/io5";

export default function SearchBar() {
  return (
    <div className="md:flex md:justify-center flex-1 ">
      <form className="flex  bg-[#f1efed]  h-[52px] rounded-md overflow-hidden">
        
        {/* Dropdown */}
        <select
          className="
            appearance-none
            h-full
            bg-transparent
            px-4
            border-r-[2px]
            border-outline
            text-gray-700
            focus:outline-none
          "
        >
          <option>All Images</option>
          <option>All Videos</option>
        </select>

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search"
          className="
            h-full
            md:w-[400px]
            w-full
            bg-transparent
            px-4
            focus:outline-none
            text-gray-700
          "
        />

        {/* Search Button */}
        <button
          type="submit"
          className="
            h-full
            w-[60px]
            bg-primary
            flex
            items-center
            justify-center
            text-white
            hover:bg-primary/80
            transition
          "
        >
          <IoSearchOutline size={22} /> 
        </button>

      </form>
    </div>
  );
}
