"use client";

import { RiArrowDropDownLine } from "react-icons/ri";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    title: "IMAGES",
    dropdown: ["Vectors", "Offset Images", "Photos", "Curated Collections"],
  },
  { title: "VIDEOS", href: "/videos" },
  { title: "ILLUSTRATIONS", href: "/illustrations" },
  { title: "EDITORIAL", href: "/editorial" },
  { title: "PRICING", href: "/pricing" },
];

export default function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav className="mt-3">
      <ul className="hidden md:flex space-x-8 items-center">
        {navItems.map((item, idx) => {
          const isActive =
            item.dropdown &&
            pathname.startsWith("/images");

          return (
            <li
              key={idx}
              className={item.dropdown ? "relative group" : ""}
            >
              {/* MAIN ITEM */}
              {item.dropdown ? (
                <button
                  type="button"
                  className={`flex items-center gap-1 font-medium tracking-wide cursor-default
                    transition-colors duration-200  
                    ${
                      isActive
                        ? "text-primary border-b-2 border-primary"
                        : "text-black hover:text-primary"
                    }
                  `}
                >
                  {item.title}
                  <RiArrowDropDownLine size={24} />
                </button>
              ) : (
                <Link
                  href={item.href!}
                  className={`font-medium tracking-wide transition-colors duration-200 py-2
                    ${
                      pathname === item.href
                        ? "text-primary border-b-2 border-primary"
                        : "text-black hover:text-primary"
                    }
                  `}
                >
                  {item.title}
                </Link>
              )}

              {/* DROPDOWN */}
              {item.dropdown && (
                <ul
                  className="absolute left-0 mt-2 w-52 bg-white rounded-md shadow-lg
                    border border-outline opacity-0 invisible
                    group-hover:opacity-100 group-hover:visible
                    transition-all duration-200 z-10"
                >
                  {item.dropdown.map((subItem, subIdx) => (
                    <li key={subIdx}>
                      <Link
                        href={`/images/${subItem
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                        className={`block px-4 py-2 hover:bg-gray-50 hover:text-primary
                          ${
                            subIdx !== item.dropdown.length - 1
                              ? "border-b border-outline"
                              : ""
                          }`}
                      >
                        {subItem}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
