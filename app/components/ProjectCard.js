'use client'
import React, { useEffect } from 'react'
import AOS from "aos";
import "aos/dist/aos.css";

const ProjectCard = (props) => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <div
      className="bg-white dark:bg-gray-900 shadow-lg rounded-2xl p-6 flex flex-col gap-3 transition-transform duration-500 hover:scale-105"
      data-aos={props.animation || "fade-up"}     // 👈 default fade-up
      data-aos-delay={props.delay || "0"}        // 👈 delay set from props
    >
      <h2 className="text-lg md:text-xl font-bold text-gray-800 dark:text-gray-100">
        {props.name}
      </h2>
      <p className="text-sm md:text-base text-gray-600 dark:text-gray-300">
        {props.descr}
      </p>
      <a
        target="_blank"
        href={props.link}
        className="mt-2 inline-block px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition"
      >
        Check Here
      </a>
    </div>
  )
}

export default ProjectCard
