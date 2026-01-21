import { MapPinIcon, PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-blue-100  pt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* 1️⃣ Nextall */}
        <div>
          <h1 className="text-2xl font-bold mb-4 cursor-pointer">
            Next<span className="text-blue-500">all</span>
          </h1>

          <ul className="space-y-3 text-gray-300">
            <li className="flex items-center gap-2 text-black">
              <MapPinIcon className="h-5 w-5 text-blue-500" />
              123 Nextall Street, City, Country
            </li>
            <li className="flex items-center gap-2 text-black">
              <PhoneIcon className="h-5 w-5 text-blue-500" />
              +123 456 7890
            </li>
            <li className="flex items-center gap-2 text-black">
              <EnvelopeIcon className="h-5 w-5 text-blue-500" />
              info@nextall.com
            </li>
          </ul>
        </div>

        {/* 2️⃣ Resources */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Resources</h2>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer text-black">Contact Us</li>
            <li className="hover:text-white cursor-pointer text-black">Products</li>
            <li className="hover:text-white cursor-pointer text-black">Shops</li>
          </ul>
        </div>

        {/* 3️⃣ About Us */}
        <div>
          <h2 className="text-xl font-semibold mb-4">About Us</h2>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer text-black">About Us</li>
            <li className="hover:text-white cursor-pointer text-black">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer text-black">Terms & Conditions</li>
            <li className="hover:text-white cursor-pointer text-black">Refund & Return Policy</li>
          </ul>
        </div>

        {/* 4️⃣ Newsletter */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Join Our Newsletter</h2>
          <div className="flex gap-2 mb-4">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-3 py-2 rounded-l-md outline-none text-gray-900"
            />
            <button className="bg-blue-600 px-4 py-2 rounded-r-md hover:bg-blue-700 transition">
              Subscribe
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-2 text-blue-600">
            <a href="#" className="hover:text-blue-400"><FaFacebookF size={20} /></a>
            <a href="#" className="hover:text-blue-400"><FaInstagram size={20} /></a>
            <a href="#" className="hover:text-blue-400"><FaLinkedinIn size={20} /></a>
          </div>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="mt-12 border-t border-gray-700 py-4 text-center text-black text-sm">
        &copy; {new Date().getFullYear()} Nextall. All rights reserved.
      </div>
    </footer>
  );
}
