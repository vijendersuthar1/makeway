/** @format */
"use client";
import React from "react";

const Button = ({ children, onClick, className = "", ...props }) => {
  return (
    <button
      className={` py-2 px-4 max-md:px-2 max-md:py-1 max-md:text-[14px] text-[#2E8B57] font-bold uppercase cursor-pointer bg-[#2E8B571A] rounded-[63px] border border-[#2E8B5766] hover:bg-[#2E8B57] hover:text-white transition-all duration-400 hover:shadow-[0_0_15px_rgba(255,255,255,0.5)] ${className}`}
      onClick={onClick}
      {...props}>
      {children}
    </button>
  );
};

export default Button;
