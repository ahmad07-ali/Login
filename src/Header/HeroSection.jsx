import { useState } from "react";
import {
  Bars3Icon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";

export default function HeroSection() {
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState({});

  const toggleSub = (key) => {
    setSubOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <header className="w-full bg-blue-600">
      <nav className="w-full px-6 py-3 flex items-center justify-between">
        
        {/* LEFT : Categories */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 bg-blue-800 text-white px-4 py-2 rounded-md font-semibold"
          >
            <Bars3Icon className="h-6 w-6" />
            Categories
            <ChevronDownIcon
              className={`h-5 w-5 transition-transform ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* DROPDOWN */}
          {open && (
            <div className="absolute left-0 mt-3 w-80 bg-gray-100 text-gray-800 rounded-md shadow-lg z-50">
              
              <CategoryItem
                label="Digital Products"
                sub={["Software & Applications"]}
                open={subOpen.digital}
                onToggle={() => toggleSub("digital")}
              />

              <SimpleItem label="Sports & Outdoor" />
              <SimpleItem label="Home & Kitchen" />

              <CategoryItem
                label="Beauty & Personal Care"
                sub={["Makeup", "Fragrances"]}
                open={subOpen.beauty}
                onToggle={() => toggleSub("beauty")}
              />

              <CategoryItem
                label="Fashion"
                sub={["Footwear", "Shirts"]}
                open={subOpen.fashion}
                onToggle={() => toggleSub("fashion")}
              />

              <CategoryItem
                label="Electronics"
                sub={["Mobile & Tablets", "Computer & Laptops"]}
                open={subOpen.electronics}
                onToggle={() => toggleSub("electronics")}
              />
            </div>
          )}
        </div>

        {/* RIGHT MENU */}
        <div className="hidden md:flex gap-8 text-white font-medium text-lg">
          <NavLink text="Home" />
          <NavLink text="Products" />
          <NavLink text="Brands" />
          <NavLink text="Shops" />
          <NavLink text="Contact" />
          <NavLink text="About" />
        </div>
      </nav>
    </header>
  );
}

/* ---------- REUSABLE COMPONENTS ---------- */

function NavLink({ text }) {
  return (
    <span className="cursor-pointer hover:text-gray-200 transition">
      {text}
    </span>
  );
}

function SimpleItem({ label }) {
  return (
    <div className="px-4 py-2 text-left cursor-pointer hover:bg-gray-200">
      {label}
    </div>
  );
}

function CategoryItem({ label, sub, open, onToggle }) {
  return (
    <div className="w-full">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-2 text-left hover:bg-gray-200"
      >
        <span>{label}</span>
        <ChevronDownIcon
          className={`h-4 w-4 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="pl-6 pb-2 text-sm">
          {sub.map((item) => (
            <div
              key={item}
              className="py-1 cursor-pointer hover:text-blue-600"
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
