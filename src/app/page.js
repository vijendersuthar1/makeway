/** @format */

import AboutHero from "@/about-us/AboutHero";
import ClientsReviews from "@/about-us/ClientsReviews";
import EmpowringHomes from "@/about-us/EmpowringHomes";
import WhyChooseMakeway from "@/about-us/WhyChooseMakeway";
import Header from "@/components/common/Header";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Header />
      <AboutHero />
      <EmpowringHomes />
      <WhyChooseMakeway />
      <ClientsReviews />
    </>
  );
}
