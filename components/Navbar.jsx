"use client";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contacts", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const MobileToggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
    setIsMenuOpen(false);
  };

  return (
    <nav
      className={`navbar ${isScrolled ? "py-3 bg-background shadow-xs" : "py-5"}`}
    >
      <div className="container flex item-center justify-between">
        <a className="text-xl font-bold text-primary items-center" href="#hero">
          <span className="relative z-10">
            <span className="text-glow text-foreground"> lovelyTech </span>{" "}
            Portfolio
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item, index) => (
            <a
              className="text-foreground/80 hover:text-primary transition-colors duration-300"
              key={index}
              href={item.href}
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Mobile Nav  */}
        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="md:hidden p-2 text-foreground z-50"
          aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
        >
          {" "}
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}{" "}
        </button>

        <div
          className={`mobile-nav ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        >
          <div className="flex flex-col space-y-8 text-xl">
            {navItems.map((item, index) => (
              <a
                className="text-foreground/80 hover:text-primary transition-colors duration-300"
                key={index}
                onClick={() => setIsMenuOpen(false)}
                href={item.href}
              >
                {item.name}
              </a>
            ))}
            <div
              onClick={MobileToggleTheme}
              className="flex gap-2 items-center"
            >
              {isDarkMode ? (
                <p className="text-foreground/80 hover:text-primary transition-colors duration-300">
                  Light Mode
                </p>
              ) : (
                <p className="text-foreground/80 hover:text-primary transition-colors duration-300">
                  Dark Mode
                </p>
              )}
              <button className="rounded-full transition-colors duration-300 focus:outline-hidden">
                {isDarkMode ? (
                  <Sun className="h-6 w-6 text-yellow-300" />
                ) : (
                  <Moon className="h-6 w-6 text-blue" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
