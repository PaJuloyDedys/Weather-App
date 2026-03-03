import { useState, useRef, useEffect } from "react";
import UnitsDropdown from "../components/UnitsDropdown";
import Logo from "../images/logo.svg";
import UnitsIcon from "../images/icon-units.svg";
import DropdownIcon from "../images/icon-dropdown.svg";

export default function Header() {
  const [isOpenUnits, setIsOpenUnits] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpenUnits(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="flex items-center justify-between max-sm:justify-center max-sm:gap-8 lg:px-4">
      <div>
        <img src={Logo} alt="Logo of site" className="max-sm:w-full" />
      </div>
      <div className="relative" ref={dropdownRef}>
        <button
          className="max-sm: flex items-center justify-between gap-3 rounded-xl bg-(--neutral-7) px-4 py-1.5 font-(family-name:--font-bricolage) font-light transition delay-100 hover:bg-(--neutral-6) focus:ring-0 focus:ring-offset-1 focus:outline-none max-lg:rounded-2xl max-lg:px-6 max-lg:py-3 max-lg:text-2xl"
          onClick={() => setIsOpenUnits((o) => !o)}
        >
          <img src={UnitsIcon} alt="icon of units in btn" />
          Units
          <img
            src={DropdownIcon}
            alt="dropdown icon"
            className={`transition-transform duration-200 ${isOpenUnits ? "rotate-180" : ""}`}
          />
        </button>
        {isOpenUnits && <UnitsDropdown />}
      </div>
    </header>
  );
}
