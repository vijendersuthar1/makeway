/** @format */

import Button from "@/components/common/Button";
import Image from "next/image";
import React from "react";

const EmpowringHomes = () => {
  return (
    <div className="flex justify-between max-w-285 w-full mx-auto items-center mt-37.5 mb-37.5 px-2 gap-5 max-md:flex-col max-md:justify-center max-md:mt-20 max-md:mb-20">
      <article>
        {" "}
        <Image
          className="max-md:max-w-87 w-full"
          src="/images/empowring-homes.png"
          alt="empowring-homes"
          height={440}
          width={547}></Image>
      </article>
      <aside className="max-w-127.5 w-full">
        <div className="max-md:mx-auto max-md:flex justify-center">
          <Button>About us</Button>
        </div>
        <h3 className="font-bold text-[48px] leading-[110.00000000000001%] max-lg:text-[40px] max-md:text-[22px] max-sm:text-[18px] max-md:text-center">
          Empowering Homes, Health & Businesses
        </h3>
        <p className="text-[#3E3E3E] max-md:text-[14px] max-sm:text-[12px] max-md:text-center">
          At Make Way India, we believe innovation should improve lives — from
          the water you drink to the opportunities you create. We are a
          forward-thinking company dedicated to providing advanced water
          treatment solutions and empowering entrepreneurs through our franchise
          and service center programs.
        </p>
      </aside>
    </div>
  );
};

export default EmpowringHomes;
