/** @format */
"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { navLinks } from "./Helper";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-[#10311E] py-2.75">
      <nav className="max-w-285 px-2 w-full mx-auto items-center flex justify-between">
        <Link href="/">
          <Image
            className="max-lg:max-w-30 max-md:max-w-20 w-full duration-300"
            src="/images/make-way-india-logo.png"
            alt="make-way-india-logo"
            height={77.2}
            width={167}
          />
        </Link>

        <div className="flex gap-5 max-lg:hidden">
          {navLinks.map((items, index) => (
            <Link
              href="/"
              className="relative text-white font-medium after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-white after:transition-all after:duration-500 hover:after:w-full"
              key={index}>
              {items.title}
            </Link>
          ))}
        </div>
        <div className="flex gap-3.5 ">
          <button className="border max-md:hidden  max-lg:text-[16px] max-lg:font-medium max-lg:px-5 max-lg:py-3 text-[18px] font-semibold border-white rounded-[314px] text-white bg-transparent px-6 py-4.5 cursor-pointer hover:bg-[#2E8B57] duration-300 hover:border-[#2E8B57] active:bg-[#2E8B57] active:border-[#2E8B57] ">
            Log In
          </button>
          <button className="border max-md:hidden max-lg:text-[16px] max-lg:font-medium max-lg:px-5 max-lg:py-3 text-[18px] font-semibold border-white rounded-[314px] text-white bg-transparent px-6 py-4.5 cursor-pointer hover:bg-[#2E8B57] duration-300 hover:border-[#2E8B57] active:bg-[#2E8B57] active:border-[#2E8B57] ">
            Sign Up
          </button>
          <button
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden text-white">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 12H21M3 6H21M3 18H21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </nav>
      <div
        className={`fixed top-0 left-0 h-full w-full md:w-64 bg-white shadow-lg transform ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 z-50`}>
        <div className="p-4">
          <button
            onClick={() => setIsMenuOpen(false)}
            className="text-gray-800 mb-4">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          {navLinks.map((item, index) => (
            <Link
              key={index}
              href={item.link}
              className="relative block py-2 text-gray-800 hover:text-green-600 text-center after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-green-600 after:transition-all after:duration-300 hover:after:w-full"
              onClick={() => setIsMenuOpen(false)}>
              {item.title}
            </Link>
          ))}
          <div className="mt-4 flex justify-center gap-2 items-center">
            <button className="border border-gray-800 rounded-[314px] text-gray-800 bg-transparent px-6 py-2 cursor-pointer active:bg-[#2E8B57] active:text-white active:border-[#2E8B57] duration-300 md:hidden max-w-37.5">
              Log In
            </button>
            <button className="border border-gray-800 rounded-[314px] text-gray-800 bg-transparent px-6 py-2 cursor-pointer active:bg-[#2E8B57] active:text-white active:border-[#2E8B57] duration-300 md:hidden max-w-37.5 ">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
