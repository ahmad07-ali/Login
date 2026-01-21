import {
    HeartIcon,
    ArrowsRightLeftIcon,
    ShoppingCartIcon,
    UserIcon,
    MagnifyingGlassIcon,
  } from "@heroicons/react/24/outline";
  
  export default function Navbar() {
    return (
      <header className="w-full border-b">
        <nav className="w-full px-6 py-4 flex items-center justify-between gap-6">
          
          {/* LEFT SIDE */}
          <div className="flex items-center gap-6 flex-1">
            {/* Logo */}
            <h1 className="text-3xl font-extrabold cursor-pointer">
              Next<span className="text-blue-600">all</span>
            </h1>
  
            {/* Search Bar (Desktop) */}
            <div className="hidden md:flex items-center border rounded-lg px-4 py-3 w-full max-w-xl">
              <MagnifyingGlassIcon className="h-6 w-6 text-gray-500" />
              <input
                type="text"
                placeholder="Search products..."
                className="ml-3 w-full outline-none bg-transparent text-base"
              />
            </div>
          </div>
  
          {/* RIGHT SIDE */}
          <div className="flex items-center gap-8">
            <NavItem icon={HeartIcon} label="Wishlist" />
            <NavItem icon={ArrowsRightLeftIcon} label="Compare" />
            <NavItem icon={ShoppingCartIcon} label="Cart" />
            <NavItem icon={UserIcon} label="Profile" />
          </div>
        </nav>
  
        {/* Mobile Search */}
        <div className="px-6 pb-4 md:hidden">
          <div className="flex items-center border rounded-lg px-2 py-3">
            <MagnifyingGlassIcon className="h-6 w-6 text-gray-500" />
            <input
              type="text"
              placeholder="Search products..."
              className="ml-3 w-7 outline-none bg-transparent text-base"
            />
          </div>
        </div>
      </header>
    );
  }
  
  /* Reusable Nav Item */
  function NavItem({ icon: Icon, label }) {
    return (
      <div className="flex items-center gap-2 cursor-pointer text-base font-medium hover:text-blue-600 transition">
        <Icon className="h-7 w-7" />
        <span className="hidden sm:inline">{label}</span>
      </div>
    );
  }
  