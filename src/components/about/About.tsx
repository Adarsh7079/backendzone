"use client";
import React, { useState, useEffect } from "react";
import { MorphyButton } from "@/components/ui/morphy-button";
import Link from "next/link";
import TargetedSprintsCard from "../TargetedSprintsCard";

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const companies = [
    { name: "Google", logo: "G" },
    { name: "GitHub", logo: "GH" },
    { name: "Meta", logo: "M" },
    { name: "Apple", logo: "A" },
    { name: "PayPal", logo: "P" },
  ];

  return (
    <div className=" text-white overflow-hidden">
      <div className="container mx-auto px-4 py-20">
        <div
          className={`text-center max-w-4xl mx-auto transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            MASTER THE TECHNICAL INTERVIEW.
            <br />
            <span className="text-gray-300">SECURE THE OFFER.</span>
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            The all-in-one platform for engineers who don't just want to "code"
            - they want
            <br />
            From Q&A fundamentals to L6 System Design.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/features">
              <MorphyButton size="lg" className="px-8 py-4">
                Start Your Free Journey
              </MorphyButton>
            </Link>
            <Link href="/features">
              <MorphyButton size="lg" className="px-8 py-4">
                Explore Roadmaps
              </MorphyButton>
            </Link>
         
          </div>
          <div className=" grid grid-cols-1 md:grid-cols-2 gap-10">
                <div
              className="relative group bg-linear-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-500 cursor-pointer overflow-hidden"
              onMouseEnter={() => setActiveCard(3)}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-xl font-bold uppercase tracking-tight">
                    Targeted Company Sprints
                  </h3>
                </div>
                <TargetedSprintsCard />
                <p className="text-sm text-gray-500 mt-6 text-center">
                  Company-specific interview prep
                </p>
              </div>
            </div>

            {/* card 2 */}
            <div
              className="relative group bg-linear-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-500 cursor-pointer overflow-hidden"
              onMouseEnter={() => setActiveCard(2)}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-xl font-bold uppercase tracking-tight text-white">
                    AI-Powered
                    <br />
                    <span className="text-blue-400">Pathfinding</span>
                  </h3>
                  <span className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">
                    Personalized
                  </span>
                </div>
                <div className="flex items-center justify-start h-48 py-4 px-4">
                  <div className="relative w-32 h-full">
                    <div className="absolute left-0 top-0 bottom-0 w-px border-l border-dashed border-blue-800/50"></div>
                    <div className="absolute left-12 top-0 bottom-0 w-px border-l border-dashed border-blue-800/50"></div>
                    <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-blue-800/40">
                      <div
                        className={`absolute inset-0 w-full bg-linear-to-b from-blue-600/50 via-blue-400 to-blue-600/50 transition-opacity duration-1000 ${activeCard === 2 ? "opacity-100" : "opacity-40"}`}
                      ></div>
                      <div className="absolute top-0 left-0 w-full h-20 bg-linear-to-b from-transparent via-blue-200 to-transparent animate-scan"></div>
                      <div
                        className={`absolute inset-0 -left-4 -right-4 bg-blue-500/10 blur-xl transition-opacity duration-1000 ${activeCard === 2 ? "opacity-100" : "opacity-0"}`}
                      ></div>
                    </div>
                    {[
                      { top: "15%", delay: "0s" },
                      { top: "50%", delay: "0.2s" },
                      { top: "85%", delay: "0.4s" },
                    ].map((node, i) => (
                      <div
                        key={`node-${i}`}
                        className="absolute left-6 -translate-x-1/2 -translate-y-1/2"
                        style={{ top: node.top }}
                      >
                        <div
                          className={`absolute inset-0 w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-md transition-all duration-700 ${activeCard === 2 ? "scale-125 opacity-100" : "scale-100 opacity-0"}`}
                        ></div>
                        <div
                          className={`relative w-4 h-4 rounded-full border border-blue-400/50 bg-gray-900 flex items-center justify-center transition-transform duration-500 ${activeCard === 2 ? "scale-110" : "scale-100"}`}
                        >
                          <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_#60a5fa]"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs text-gray-400 font-medium tracking-wide">
                    ADAPTIVE ROADMAPS
                  </p>
                </div>
              </div>

              <style jsx>{`
                @keyframes scan {
                  0% {
                    top: -20%;
                  }
                  100% {
                    top: 120%;
                  }
                }
                .animate-scan {
                  animation: scan 3s linear infinite;
                }
              `}</style>
            </div>
            {/* Card 3*/}
            <div
              className="relative group bg-linear-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-500 cursor-pointer overflow-hidden"
              onMouseEnter={() => setActiveCard(3)}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="absolute inset-0 bg-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-xs text-gray-500">
                    bootcamp-digest-real
                  </span>
                  <span className="text-xs text-gray-500">Just discord-oc</span>
                </div>
                <div className="text-center py-8">
                  <h2 className="text-6xl font-bold bg-linear-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
                    1.2M+
                  </h2>
                  <p className="text-lg font-semibold text-gray-300">
                    Strong Community
                  </p>
                  <p className="text-sm text-gray-500">Active Coders Jammed</p>
                </div>
                <div className="mt-6 bg-gray-800/50 rounded-lg p-4 font-mono text-xs text-gray-400">
                  <div className="flex gap-2">
                    <span className="text-blue-400">const</span>
                    <span>community = await</span>
                  </div>
                  <div className="ml-4 text-gray-500">join(platform);</div>
                </div>
              </div>
            </div>

            {/* Card 4*/}
            <div
              className="relative group bg-linear-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-500 cursor-pointer overflow-hidden"
              onMouseEnter={() => setActiveCard(4)}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-xl font-bold uppercase">
                    Architect Like a Pro
                  </h3>
                  <span className="text-xs text-gray-500">
                    System Learning Improved
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-800/50 rounded-lg p-4 font-mono text-xs">
                    <div className="text-gray-500 mb-2"> Load Balance</div>
                    <div className="flex gap-2">
                      <span className="text-purple-400">function</span>
                      <span className="text-blue-400">route</span>
                    </div>
                    <div className="text-gray-400 ml-2">distribute()</div>
                  </div>
                  <div className="space-y-2">
                    <div className="bg-blue-600 text-white px-3 py-2 rounded text-xs font-semibold text-center">
                      System Design
                    </div>
                    <div className="bg-gray-800 px-3 py-1 rounded text-xs text-gray-400 text-center">
                      Microservices
                    </div>
                    <div className="bg-gray-800 px-3 py-1 rounded text-xs text-gray-400 text-center">
                      Scaling
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-6">
                  Master system architecture patterns
                </p>
              </div>
            </div>
          </div>
          <div className="w-full">
            <div
              className={`text-center mt-20 transition-all duration-1000 delay-500 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <h2 className="text-4xl font-bold mb-4">
                READY TO LAND OF OUR
                <br />
                <span className="text-gray-400">YOUR DREAM OFFER?</span>
              </h2>
            </div>
            <Link href="/features">
              <MorphyButton size="lg" className="mt-6 flex mx-auto">
                Start Today. Accelerate Your Career
              </MorphyButton>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
