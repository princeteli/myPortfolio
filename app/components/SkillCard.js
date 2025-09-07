import Image from "next/image";
import React from "react";

const SkillCard = (props) => {
  return (
    <div className="flex flex-col items-center p-4 rounded-2xl shadow-md text-center gap-3 max-w-xs mx-auto sm:max-w-sm md:max-w-md lg:max-w-lg">
      {/* Responsive Image */}
      <Image
        className="w-10 h-10 sm:w-20 sm:h-20 md:w-25 md:h-25 lg:w-30 lg:h-30 rounded-full object-cover"
        src={props.image}
        alt="Skill"
      />
      {/* Responsive Text */}
      <p className="text-sm sm:text-base md:text-lg text-gray-400 dark:text-gray-300 hover:text-white break-words">
        {props.title} <br/>
       {props.description}
      </p>
    </div>
  );
};

export default SkillCard;

