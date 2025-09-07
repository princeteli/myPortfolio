"use client";
import React, { useEffect } from "react";
import Header from "../components/Header";
import ProjectCard from "../components/ProjectCard";
import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";

const Page = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <main className="overflow-x-hidden relative">
      {/* Gradient Background */}
      <Image
        className="absolute top-0 right-0 opacity-60 -z-10 max-w-[80%] sm:max-w-[60%] lg:max-w-none"
        src="/gradient.png"
        alt="gradient"
        data-aos="fade-left"
        data-aos-duration="1500"
      />

      {/* Blue Effect */}
      <div
        className="h-0 w-[25rem] sm:w-[35rem] lg:w-[40rem] absolute top-[20%] right-[-10%] shadow-[0_0_600px_15px_#e99b63] sm:shadow-[0_0_800px_20px_#e99b63] -rotate-[30deg] -z-10"
        data-aos="zoom-in"
        data-aos-duration="2000"
      ></div>

      {/* Header */}
      <Header />

      {/* Projects Section */}
      <div className="px-4 sm:px-8 lg:px-20 py-10">
        <h1
          className="text-center font-bold text-3xl sm:text-4xl lg:text-5xl mb-10"
          data-aos="fade-up"
        >
          My Projects
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProjectCard
            name="Laundry Services Booking"
            descr="A Laundry Services Booking project allows users to schedule pickups, track orders, and manage laundry services online. It streamlines operations for providers and offers convenience, transparency, and timely service to customers."
            link="https://delicate-custard-906d28.netlify.app/"
            data-aos="fade-up"
            data-aos-delay="100"
          />

          <ProjectCard
            name="Portfolio Website"
            descr="A responsive portfolio website built with Next.js and Tailwind CSS. Showcases skills, projects, and a contact form to connect with potential clients and employers."
            link="https://yourportfolio.netlify.app/"
            data-aos="fade-up"
            data-aos-delay="200"
          />

          <ProjectCard
            name="E-commerce Store"
            descr="An e-commerce store project with product listing, cart management, and checkout features. It provides users a smooth shopping experience and secure transactions."
            link="https://myecommerce.netlify.app/"
            data-aos="fade-up"
            data-aos-delay="300"
          />
        </div>
      </div>
    </main>
  );
};

export default Page;
