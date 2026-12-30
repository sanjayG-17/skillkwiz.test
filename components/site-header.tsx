"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Resources", href: "/blog" },
  { label: "Investors", href: "/investors" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <header className="w-full sticky top-0 left-0 z-50 bg-white">
      <nav className="max-w-7xl mx-auto px-6 h-20 md:h-24 flex items-center justify-between md:justify-start">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0"
          onClick={() => setIsMenuOpen(false)}
        >
          <Image
            src="/images/logo.png"
            alt="SkillKwiz - How much do you know?"
            width={220}
            height={61}
            priority
            className="h-11 sm:h-12 md:h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center md:ml-14 lg:ml-24 xl:ml-32 gap-7 lg:gap-10">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`font-serif text-[16px] lg:text-[17px] tracking-normal whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? "text-[#9f6079]"
                    : "text-[#2d2d2d] hover:text-[#9f6079]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#2d2d2d] p-2 focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-md px-6 py-4 flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`font-serif py-2.5 text-base transition-colors duration-200 ${
                  isActive
                    ? "text-[#9f6079]"
                    : "text-[#2d2d2d] hover:text-[#9f6079]"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
