"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

const EnrollmentCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const companies = [
    { name: "GitHub", icon: "/github.svg", subtitle: "Software Engineers", description: "Version Control Platform" },
    { name: "META", icon: "/meta.svg", subtitle: "Product Managers", description: "Social Platform" },
    { name: "Apple", icon: "/apple.svg", subtitle: "AI / Systems", description: "Hardware & Software" },
    { name: "Google", icon: "/google.svg", subtitle: "Cloud Engineers", description: "Search & Cloud" },
    { name: "Anaconda", icon: "/globe.svg", subtitle: "Data Scientists", description: "Python Distribution" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % companies.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [companies.length]);

  return (
    // overflow-hidden is key to hide the cards "waiting" on the sides
    <div className="relative h-50 w-full max-w-sm mx-auto overflow-hidden rounded-2xl ">
      {companies.map((company, index) => {
        const isActive = index === currentIndex;
        // Logic to determine if card should be staged to the right or sliding out to the left
        const isPast = (index < currentIndex && !(currentIndex === companies.length - 1 && index === 0)) || 
                       (currentIndex === 0 && index === companies.length - 1);

        return (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-700 ease-in-out
              ${isActive 
                ? "translate-x-0 opacity-100 z-10" 
                : isPast 
                  ? "-translate-x-full opacity-0 z-0" // Slide out left
                  : "translate-x-full opacity-0 z-0"  // Waiting on the right
              }
            `}
          >
            <div
              className="h-full w-full border px-6 flex items-center justify-between 
                         border-zinc-200  dark:border-white/10  bg-zinc-50 dark:bg-zinc-950/50
                         transition-colors duration-500"
            >
              {/* Icon */}
              <div className="flex-shrink-0 bg-zinc-100 dark:bg-zinc-900 p-2 rounded-xl">
                <Image
                  src={company.icon}
                  alt={company.name}
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain dark:invert-0 invert"
                />
              </div>

              {/* Company Info */}
              <div className="flex-1 px-4 text-left">
                <h4 className="text-lg font-bold text-zinc-900 dark:text-white leading-tight">
                  {company.name}
                </h4>
                <p className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">
                  {company.subtitle}
                </p>
              </div>

              {/* Description */}
              <div className="flex-shrink-0 max-w-[100px] text-right">
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-medium leading-tight italic">
                  {company.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default EnrollmentCarousel;