"use client"
import React, { useEffect } from "react"; 
import AOS from "aos";
import "aos/dist/aos.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Image from "next/image";

const Page = () => {
  useEffect(() => {
    AOS.init({
      duration:1500,
      once:true
    });
  },[]);



  return (
    <main>
      {/* Gradient image  */}
      <Image
        className=" absolute top-0 right-0 opacity-60 -z-10 "
        src="/gradient.png"
        alt="gradient"
      />

      {/* blue effict */}
      <div className="h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg] -z-10  "></div>

      <Header />
      <Hero />
    </main>
  );
};

export default Page;
