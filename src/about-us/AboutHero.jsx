/** @format */
"use client";
import React from "react";
import Button from "../components/common/Button";

const AboutHero = () => {
  return (
    <div className="bg-[url(/images/hero-bg.jpg)] h-[calc(100vh-111px)] px-2 bg-cover bg-center items-center flex flex-col">
      <button className="max-w-28.5 py-2 px-4 max-md:px-2 max-md:py-1 max-md:text-[14px] text-white font-bold uppercase cursor-pointer bg-[#FFFFFF26] rounded-[63px] border border-white transition-all duration-400 hover:shadow-[0_0_15px_rgba(255,255,255,0.5)] mt-20 max-md:mt-10">
        About Us
      </button>
      <h1 className="font-extrabold text-[66px] text-white max-lg:text-[50px] max-md:text-[30px] text-center">
        Smart Water. Smart Business.
      </h1>
      <p className="text-center text-[18px] leading-[140%] max-w-231.25 w-full max-md:text-[14px]">
        At Make Way India, we are driven by a mission to revolutionize water
        usage and health through innovative, sustainable, and maintenance-free
        technology. Our products are designed to enhance the quality of water
        using advanced magnetic science — without chemicals, filters, or
        electricity.
      </p>
    </div>
  );
};

export default AboutHero;
