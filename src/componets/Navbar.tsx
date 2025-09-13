"use client";
import { useState } from "react";
import Link from "next/link";
import { FaChevronDown } from "react-icons/fa";
import { IoMenuOutline, IoClose } from "react-icons/io5";

export default function Navbar() {
  const [open, setOpen] = useState(false);
    const menuItems = [
    { name: "Create platform", href: "/create-platform" },
    { name: "Agentsplatform", href: "/agentsplatform" },
    { name: "Developers", href: "/developers" },
    { name: "Resources", href: "/resources" },
    { name: "Enterprise pricing", href: "/pricing" },
  ];
  return (
    <nav className="w-full flex p-6 lg:py-5 lg:px-10 items-center justify-between gap-2">
      {/* Logo */}
      <div className="text-xl font-[700] text-black">
        <Link href="/">IIEleventLabs</Link>
      </div>

     
      <div className="hidden lg:block  grow m-auto">
         <div className="flex justify-center items-center gap-6">
          {menuItems.map((item) => (
            <Link className="flex justify-center items-center gap-1 text-nowrap"  key={item.name} href={item.href}>
              {item.name} <span className="block pt-1.5"><FaChevronDown size={10} /></span>
            </Link>
          ))}
        </div>
      </div>

      {/* Right side buttons */}
      <div className="text-end">
        <div className="flex gap-2 justify-center px-2">
          <button className="hidden lg:block bg-gray-300 text-black rounded-full text-sm py-1 px-4">
            Login
          </button>
          <button className="bg-black text-white rounded-full text-sm py-1 px-4">
            Sign up
          </button>

          {/* Hamburger for mobile */}
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden"
          >
            <IoMenuOutline size={30} />
          </button>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {open && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col p-6 lg:hidden">
          {/* Close button */}
          <button
            onClick={() => setOpen(false)}
            className="self-end mb-4"
          >
            <IoClose size={30} />
          </button>

          {/* Menu content */}
          <div className="flex flex-col gap-4">
            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            <Link href="/about" onClick={() => setOpen(false)}>About</Link>
            <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
