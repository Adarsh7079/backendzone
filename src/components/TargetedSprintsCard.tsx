"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

const TargetedSprintsCard = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const companies = [
        { name: "GitHub", icon: "/github.svg", subtitle: "Software Engineers", description: "Version Control Platform" },
        { name: "META", icon: "/meta.svg", subtitle: "Product Managers", description: "Social Platform" },
        { name: "Apple", icon: "/apple.svg", subtitle: "AI / Systems", description: "Hardware & Software" },
        { name: "Google", icon: "/google.svg", subtitle: "Cloud Engineers", description: "Search & Cloud" },
        { name: "Anaconda", icon: "/globe.svg", subtitle: "Data Scientists", description: "Python Distribution" },
    ];
    useEffect(() => {
        const interval = setInterval(() => {
            if (!isAnimating) {
                setIsAnimating(true);
                setTimeout(() => {
                    setCurrentIndex((prev) => (prev + 1) % companies.length);
                    setIsAnimating(false);
                }, 600);
            }
        }, 3500);
        return () => clearInterval(interval);
    }, [isAnimating, companies.length]);
    const getOffset = (index: number) => {
        const diff = index - currentIndex;
        if (diff === 0) return 0;
        if (diff === 1 || diff === -(companies.length - 1)) return 1;
        if (diff === -1 || diff === companies.length - 1) return -1;
        return 2;
    };
    const getStyle = (offset: number) => {
        if (offset === 0)
            return { transform: "translateZ(0) scale(1)", zIndex: 30, opacity: 1 };
        if (offset === 1)
            return { transform: "translateX(160px) translateZ(-80px) scale(0.9)", zIndex: 20, opacity: 0.6 };
        if (offset === -1)
            return { transform: "translateX(-160px) translateZ(-80px) scale(0.9)", zIndex: 20, opacity: 0.6 };
        return { opacity: 0, zIndex: 0 };
    }
    return (
        <div className="relative h-40 flex items-center justify-center">
            <div
                className="relative w-full max-w-sm h-full"
                style={{ perspective: "1200px" }}
            >
                {companies.map((company, index) => {
                    const offset = getOffset(index);

                    return (
                        <div
                            key={index}
                            className="absolute inset-0 transition-all duration-700 ease-out"
                            style={{ ...getStyle(offset), transformStyle: "preserve-3d" }}
                        >
                            <div
                                className={`h-full rounded-xl border px-6 flex items-center justify-between
                ${offset === 0 ? "border-white/90 bg-black" : "border-white/70 bg-gray-900"}
              `}
                            >
                                <div className="flex-shrink-0">
                                    <Image
                                        src={company.icon}
                                        alt={company.name}
                                        width={40}
                                        height={40}
                                        className="w-10 h-10 object-contain invert"
                                    />
                                </div>
                                <div className="flex-1 px-4 text-left">
                                    <h4 className="text-lg font-bold text-white">
                                        {company.name}
                                    </h4>
                                    <p className="text-xs text-gray-400 uppercase">
                                        {company.subtitle}
                                    </p>
                                </div>
                                <div className="flex-shrink-0 max-w-[120px] text-right">
                                    <p className="text-xs text-gray-500 leading-snug">
                                        {company.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default TargetedSprintsCard;
