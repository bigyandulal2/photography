"use client";

import Logo from "./Logo";
import SearchBar from "./SearchBar";
import DesktopNav from "./DesktopNav";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";
import MobileNav from "./MobileNav";
import Hamburger from "../HamBurger";
import { useState, useEffect } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
  }, [isMenuOpen]);

  return (
    <>
      <header className="pt-[8px] pb-3 px-3 md:px-5 bg-white shadow-sm relative z-50">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex md:items-center gap-2 flex-col lg:flex-row">
            
            {/* Logo + Hamburger */}
            <div className="flex-center-between w-full lg:w-auto">
              <Logo />

              <div className="lg:hidden">
              <Hamburger isOpen={isMenuOpen} setIsOpen={setIsMenuOpen}/>
              </div>
            </div>

            <SearchBar />

            <div className="hidden lg:flex gap-2">
              <LoginForm color="text-primary" text="text-black"/>
              <SignupForm color="text-primary" text="text-black"/>
            </div>
          </div>

          <DesktopNav />
        </div>
      </header>

      {/* Backdrop */}
      {isMenuOpen && (
        <div
        className="
        fixed inset-0 z-40 transition-opacity duration-300
        bg-black/30 backdrop-blur-sm
        lg:bg-transparent lg:backdrop-blur-none
      "
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile Nav */}
      <MobileNav isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
    </>
  );
}
