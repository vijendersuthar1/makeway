/** @format */

import { ListIcon } from "@/components/common/Icons";
import Image from "next/image";
import React from "react";

const WhyChooseMakeway = () => {
  return (
    <div className="bg-[#241DB6]">
      <div className="flex justify-between max-w-285 w-full mx-auto items-center pt-25 pb-25 px-2 gap-5 max-md:flex-col max-md:justify-center max-lg:flex-col-reverse  ">
        <article className="max-w-131.25 w-full">
          <div className="max-lg:flex justify-center">
            <button className=" py-2 px-4 max-md:px-2 max-md:py-1 max-md:text-[14px] text-white font-bold uppercase cursor-pointer bg-[#FFFFFF26] rounded-[63px] border border-white transition-all duration-400 hover:shadow-[0_0_15px_rgba(255,255,255,0.5)] ">
              Franchise Opportunity
            </button>
          </div>
          <h3 className="text-white leading-[110.00000000000001%] font-bold text-[48px] max-lg:text-[40px] max-md:text-[30px] max-sm:text-[22px] max-lg:text-center max-lg:mt-2">
            Why Choose Make Way India?
          </h3>
          <p className="text-white leading-[140%] mt-4 mb-5 max-lg:text-center max-md:text-[14px]">
            At Make Way India, we combine cutting-edge technology with a
            commitment to better living. From revolutionary water purification
            solutions to lucrative business partnerships, we bring you products
            and opportunities that make a real difference. Our goal is to
            enhance lives, protect the environment, and empower individuals to
            succeed.
          </p>
          <div className="flex flex-col gap-2.5">
            <div className="flex gap-1.5 items-center text-white">
              <ListIcon />
              <p className="font-semibld leading-[19.31px]  max-md:text-[14px]">
                Innovative Technology – Cutting-edge products that deliver
                results.
              </p>
            </div>
            <div className="flex gap-1.5 items-center text-white">
              <ListIcon />
              <p className="font-semibld leading-[19.31px]  max-md:text-[14px]">
                Proven Expertise – Years of experience in the water treatment
                industry.
              </p>
            </div>{" "}
            <div className="flex gap-1.5 items-center text-white">
              <ListIcon />
              <p className="font-semibld leading-[19.31px]  max-md:text-[14px]">
                Nationwide Reach – Expanding network across multiple states.
              </p>
            </div>{" "}
            <div className="flex gap-1.5 items-center text-white">
              <ListIcon />
              <p className="font-semibld leading-[19.31px]  max-md:text-[14px]">
                Full Partner Support – Training, marketing, and operational
                guidance.
              </p>
            </div>{" "}
            <div className="flex gap-1.5 items-center text-white">
              <ListIcon />
              <p className="font-semibld leading-[19.31px]  max-md:text-[14px]">
                Purpose-Driven Vision – Focused on health and entrepreneurship.
              </p>
            </div>
          </div>
        </article>
        <aside>
          <Image
            src="/images/trust-makeway.png"
            alt="trust-makewy"
            height={515}
            width={547}></Image>
        </aside>
      </div>
    </div>
  );
};

export default WhyChooseMakeway;
