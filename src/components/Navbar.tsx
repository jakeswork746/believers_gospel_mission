import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { FaBars, FaChevronDown, FaTimes } from "react-icons/fa";
import logo from "../assets/bgm_logo.jpg";

type NavChild = { id: number; link_text: string; url: string };

type NavItem =
  | { id: number; text: string; url: string; dropdown?: undefined }
  | { id: number; text: string; dropdown: NavChild[]; url?: undefined };

const navLinks: NavItem[] = [
  { id: 1, text: "Home", url: "/" },
  {
    id: 2,
    text: "About",
    dropdown: [
      { id: 1, link_text: "About Us", url: "/about" },
      { id: 2, link_text: "History", url: "/history" },
      { id: 3, link_text: "Article Of Faith", url: "/aof" },
      { id: 4, link_text: "Branches", url: "/branches" },
    ],
  },
  { id: 3, text: "Ministries", url: "/ministry" },
  { id: 4, text: "Sermons", url: "/sermons" },
  { id: 5, text: "Events", url: "/events" },
  { id: 6, text: "Gallery", url: "/gallery" },
  { id: 7, text: "Leadership", url: "/leadership" },
  { id: 9, text: "Contact", url: "/contact" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY >= 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const desktopLinkClass = (isActive: boolean) =>
    `text-[15px] font-medium transition-colors duration-200 ${
      isActive
        ? "text-[#e41e26]"
        : isScrolled
          ? "text-[#050505] hover:text-[#e41e26]"
          : "text-white/90 hover:text-white"
    }`;

  return (
    <div className="fixed inset-x-0 top-0 z-[999]">
      <header
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-md"
            : "border-b border-white/15 bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
          <NavLink
            to="/"
            className="flex items-center gap-3 rounded-md bg-[#050505] px-3 py-1 backdrop-blur-md"
          >
            <img
              src={logo}
              alt="Church Logo"
              className="w-30 h-30 lg:w-16 lg:h-16 object-cover rounded-md"
            />
            <span className="uppercase text-2xl lg:text-3xl font-extrabold leading-tight text-white">
              BGM
            </span>
          </NavLink>

          <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navLinks.map((item) =>
              item.dropdown ? (
                <div key={item.id} className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.id ? null : item.id)
                    }
                    className={`flex cursor-pointer items-center gap-1 ${desktopLinkClass(
                      openDropdown === item.id,
                    )}`}
                    aria-expanded={openDropdown === item.id}
                    aria-haspopup="true"
                  >
                    {item.text}
                    <FaChevronDown
                      className={`text-[10px] transition-transform duration-200 ${
                        openDropdown === item.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openDropdown === item.id && (
                    <div className="absolute top-full left-0 mt-3 w-52 rounded-lg bg-white p-2 shadow-xl ring-1 ring-black/5">
                      {item.dropdown.map((drop) => (
                        <NavLink
                          key={drop.id}
                          to={drop.url}
                          className={({ isActive }) =>
                            `block rounded-md px-3 py-2 text-[14px] transition-colors ${
                              isActive
                                ? "font-semibold text-[#e41e26]"
                                : "text-[#050505] hover:bg-[#e41e26]/10 hover:text-[#e41e26]"
                            }`
                          }
                          onClick={() => setOpenDropdown(null)}
                        >
                          {drop.link_text}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.id}
                  to={item.url}
                  className={({ isActive }) => desktopLinkClass(isActive)}
                >
                  {item.text}
                </NavLink>
              ),
            )}

            <Link
              to="/giving"
              className="ml-2 rounded-md bg-[#e41e26] px-5 py-2 text-[13px] font-semibold tracking-wide text-white uppercase transition-colors hover:bg-[#c91a20]"
            >
              Give Online
            </Link>
          </nav>

          <button
            type="button"
            className={`text-2xl transition-colors lg:hidden ${
              isScrolled ? "text-[#050505]" : "text-white"
            }`}
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <div className="max-h-[calc(100dvh-10rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-[#050505]/95 backdrop-blur-xl lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 sm:px-6">
            {navLinks.map((item) =>
              item.dropdown ? (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.id ? null : item.id)
                    }
                    className="flex w-full items-center justify-between py-2 text-[15px] font-medium text-white"
                    aria-expanded={openDropdown === item.id}
                  >
                    {item.text}
                    <FaChevronDown
                      className={`text-xs transition-transform duration-200 ${
                        openDropdown === item.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openDropdown === item.id && (
                    <div className="mt-1 mb-2 flex flex-col gap-1 border-l border-[#e41e26]/50 pl-4">
                      {item.dropdown.map((drop) => (
                        <NavLink
                          key={drop.id}
                          to={drop.url}
                          className={({ isActive }) =>
                            `py-1.5 text-sm transition-colors ${
                              isActive
                                ? "text-[#e41e26]"
                                : "text-gray-300 hover:text-[#e41e26]"
                            }`
                          }
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {drop.link_text}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.id}
                  to={item.url}
                  className={({ isActive }) =>
                    `py-2 text-[15px] font-medium transition-colors ${
                      isActive
                        ? "text-[#e41e26]"
                        : "text-white hover:text-[#e41e26]"
                    }`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.text}
                </NavLink>
              ),
            )}

            <Link
              to="/giving"
              className="mt-3 block w-full rounded-md bg-[#e41e26] py-2.5 text-center text-[14px] font-semibold text-white transition-colors hover:bg-[#c91a20]"
              onClick={() => setIsMenuOpen(false)}
            >
              Give Online
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
};

export default Header;
