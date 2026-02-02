/** @format */
"use client";
import Button from "@/components/common/Button";
import Image from "next/image";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const ClientsReviews = () => {
  return (
    <div className="mx-auto max-w-285 w-full mt-37 mb-37">
      <div className="flex justify-center">
        <Button>Testimonals</Button>
      </div>
      <p className="font-bold text-[48px] text-center leading-[110.00000000000001%]">
        What Our Clients Say
      </p>
      <div className="mt-10">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
          }}
          className="mySwiper">
          <SwiperSlide>
            <div className="flex flex-col items-center justify-center">
              <div className="p-[21px_24px] max-w-135 w-full shadow-[0_0_18.8px_0_#2E8B573B]">
                <Image
                  className=" mx-auto"
                  src="/images/stars.png"
                  alt="ratings"
                  height={38}
                  width={200}></Image>
                <p className="font-[16px] leading-[150%] text-[#3E3E3E] text-center">
                  My family drinks healthier water every day. I even became a
                  franchise partner and now earn monthly! Simple device,
                  powerful results. Our clinic recommends INJK to every patient.
                </p>
              </div>
              <div className="flex gap-4 items-center mt-7.25">
                <Image
                  src="/images/user-arti.png"
                  alt="user"
                  height={56}
                  width={56}></Image>
                <div>
                  <p className="font-medium text-[20px] leading-[140%]">
                    Aarti
                  </p>
                  <p className="text-[#595959]">New Delhi</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="flex flex-col items-center justify-center">
              <div className="p-[21px_24px] max-w-135 w-full shadow-[0_0_18.8px_0_#2E8B573B]">
                <Image
                  className=" mx-auto"
                  src="/images/stars.png"
                  alt="ratings"
                  height={38}
                  width={200}></Image>
                <p className="font-[16px] leading-[150%] text-[#3E3E3E] text-center">
                  My family drinks healthier water every day. I even became a
                  franchise partner and now earn monthly! Simple device,
                  powerful results. Our clinic recommends INJK to every patient.
                </p>
              </div>
              <div className="flex gap-4 items-center mt-7.25">
                <Image
                  src="/images/user-arti.png"
                  alt="user"
                  height={56}
                  width={56}></Image>
                <div>
                  <p className="font-medium text-[20px] leading-[140%]">
                    Aarti
                  </p>
                  <p className="text-[#595959]">New Delhi</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="flex flex-col items-center justify-center">
              <div className="p-[21px_24px] max-w-135 w-full shadow-[0_0_18.8px_0_#2E8B573B]">
                <Image
                  className=" mx-auto"
                  src="/images/stars.png"
                  alt="ratings"
                  height={38}
                  width={200}></Image>
                <p className="font-[16px] leading-[150%] text-[#3E3E3E] text-center">
                  My family drinks healthier water every day. I even became a
                  franchise partner and now earn monthly! Simple device,
                  powerful results. Our clinic recommends INJK to every patient.
                </p>
              </div>
              <div className="flex gap-4 items-center mt-7.25">
                <Image
                  src="/images/user-arti.png"
                  alt="user"
                  height={56}
                  width={56}></Image>
                <div>
                  <p className="font-medium text-[20px] leading-[140%]">
                    Aarti
                  </p>
                  <p className="text-[#595959]">New Delhi</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="flex flex-col items-center justify-center">
              <div className="p-[21px_24px] max-w-135 w-full shadow-[0_0_18.8px_0_#2E8B573B]">
                <Image
                  className=" mx-auto"
                  src="/images/stars.png"
                  alt="ratings"
                  height={38}
                  width={200}></Image>
                <p className="font-[16px] leading-[150%] text-[#3E3E3E] text-center">
                  My family drinks healthier water every day. I even became a
                  franchise partner and now earn monthly! Simple device,
                  powerful results. Our clinic recommends INJK to every patient.
                </p>
              </div>
              <div className="flex gap-4 items-center mt-7.25">
                <Image
                  src="/images/user-arti.png"
                  alt="user"
                  height={56}
                  width={56}></Image>
                <div>
                  <p className="font-medium text-[20px] leading-[140%]">
                    Aarti
                  </p>
                  <p className="text-[#595959]">New Delhi</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default ClientsReviews;
