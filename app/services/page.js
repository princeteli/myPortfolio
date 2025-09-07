'use client'
import React from "react";
import Header from "../components/Header";
import Image from "next/image";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "₹7,999",
      description: "Best for individuals & freelancers.",
      features: [
        "1-page Landing Page / Portfolio",
        "Mobile Responsive Design",
        "Basic Contact Form (Formspree/EmailJS)",
        "1 Week Free Support",
      ],
    },
    {
      name: "Standard",
      price: "₹14,999",
      description: "Best for small businesses.",
      features: [
        "3–5 Page Business Website",
        "Custom Tailwind/Bootstrap Design",
        "ShadCN & Skiper UI Components",
        "Contact Form Integration",
        "Basic SEO Optimization",
        "2 Weeks Free Support",
      ],
      highlight: true,
    },
    {
      name: "Premium",
      price: "₹29,999",
      description: "Best for startups & companies.",
      features: [
        "6–10 Page Advanced Website",
        "Modern UI/UX with Animations",
        "3D Models & Spline Integration",
        "ShadCN / Skiper UI Custom Components",
        "E-Commerce Frontend (Products + Cart)",
        "Payment Integration (Redirect)",
        "SEO & Performance Optimization",
        "1 Month Free Support",
      ],
    },
  ];

  return (
    <main className="overflow-x-hidden">
      <Image
        className="absolute top-0 right-0 opacity-60 -z-10 max-w-[80%] sm:max-w-[60%] lg:max-w-none"
        src="/gradient.png"
        alt="gradient"
      />

      {/* blue effect */}
      <div className="h-0 w-[25rem] sm:w-[35rem] lg:w-[40rem] absolute top-[20%] right-[-10%] shadow-[0_0_600px_15px_#e99b63] sm:shadow-[0_0_800px_20px_#e99b63] -rotate-[30deg] -z-10"></div>

      <Header />

      <div className="py-16 px-6">
        <h2
          className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white"
          data-aos="fade-down"
          data-aos-duration="1200"
        >
          Pricing Plans
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              data-aos={
                index === 0
                  ? "fade-right"
                  : index === 1
                  ? "zoom-in"
                  : "fade-left"
              }
              data-aos-duration="1200"
              className={`rounded-2xl shadow-lg p-8 flex flex-col justify-between transition-transform duration-500 hover:scale-105
              ${
                plan.highlight
                  ? "bg-blue-600 text-white scale-105"
                  : "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              }`}
            >
              <div>
                <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
                <p className="text-xl font-bold mb-4">{plan.price}</p>
                <p className="mb-6">{plan.description}</p>
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      ✅ <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                data-aos="fade-up"
                data-aos-duration="1000"
                className={`mt-8 py-3 px-6 rounded-xl font-semibold transition-all ${
                  plan.highlight
                    ? "bg-white text-blue-600 hover:bg-gray-200"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Pricing;
