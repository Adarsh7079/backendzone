"use client";

import React, { useState, useEffect } from "react";
import { Code2, Database, Cpu, BookOpen } from "lucide-react";
import Link from "next/link";

// ===================== Button =====================
interface MorphyButtonProps {
  children: React.ReactNode;
  size?: "md" | "lg";
}

const MorphyButton = ({ children, size = "md" }: MorphyButtonProps) => {
  const sizeClasses = size === "lg" ? "px-8 py-4 text-lg" : "px-6 py-3";
  return (
    <button
      className={`${sizeClasses} bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300`}
    >
      {children}
    </button>
  );
};

// ===================== Floating Icon =====================
interface FloatingIconProps {
  Icon: React.ElementType;
  delay: number;
  duration: number;
  path: string;
  top: string;
  left: string;
}

const FloatingIcon = ({
  Icon,
  delay,
  duration,
  path,
  top,
  left,
}: FloatingIconProps) => {
  return (
    <div
      className="absolute"
      style={{
        top,
        left,
        animation: `${path} ${duration}s ease-in-out ${delay}s infinite`,
        willChange: "transform",
      }}
    >
      <div className="bg-transparent backdrop-blur-sm p-3 rounded-xl border border-white/20 shadow-lg">
        <Icon className="w-6 h-6 text-white-400" />
      </div>
    </div>
  );
};

// ===================== Code Editor =====================
const CodeEditor = () => {
  const [code, setCode] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  const codeLines = [
    "// Binary Search Implementation",
    "function binarySearch(arr, target) {",
    "  let left = 0, right = arr.length - 1;",
    "  while (left <= right) {",
    "    const mid = Math.floor((left + right) / 2);",
    "    if (arr[mid] === target) return mid;",
    "    if (arr[mid] < target) left = mid + 1;",
    "    else right = mid - 1;",
    "  }",
    "  return -1;",
    "}",
  ];

  useEffect(() => {
    if (lineIndex < codeLines.length) {
      if (charIndex < codeLines[lineIndex].length) {
        const timeout = setTimeout(() => {
          setCode((prev) => prev + codeLines[lineIndex][charIndex]);
          setCharIndex(charIndex + 1);
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setCode((prev) => prev + "\n");
          setLineIndex(lineIndex + 1);
          setCharIndex(0);
        }, 200);
        return () => clearTimeout(timeout);
      }
    } else {
      const timeout = setTimeout(() => {
        setCode("");
        setLineIndex(0);
        setCharIndex(0);
      }, 3000);
      return () => clearTimeout(timeout);
    }
  }, [lineIndex, charIndex]);

  return (
    <div
      className="
        relative w-full h-full rounded-2xl
        bg-white dark:bg-transparent
        border border-slate-200 dark:border-slate-700/50
        shadow-2xl overflow-hidden
      "
    >
      {/* Header */}
      <div
        className="
          backdrop-blur-sm
          bg-slate-100 dark:bg-transparent
          border-b border-slate-200 dark:border-slate-700/50
          px-4 py-3 flex items-center gap-2
        "
      >
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="ml-4 text-sm text-slate-600 dark:text-slate-400 font-mono">
          algorithm.js
        </div>
      </div>

      {/* Code */}
      <div className="p-6 font-mono text-sm">
        <pre className="text-slate-700 dark:text-slate-300">
          <code>
            {code}
            <span className="animate-pulse">|</span>
          </code>
        </pre>
      </div>

      {/* Floating Icons (FIXED POSITIONS) */}
      <FloatingIcon
        Icon={Code2}
        delay={0}
        duration={6}
        path="float1"
        top="15%"
        left="10%"
      />
      <FloatingIcon
        Icon={Database}
        delay={1}
        duration={7}
        path="float2"
        top="65%"
        left="15%"
      />
      <FloatingIcon
        Icon={Cpu}
        delay={2}
        duration={8}
        path="float3"
        top="25%"
        left="70%"
      />
      <FloatingIcon
        Icon={BookOpen}
        delay={3}
        duration={6.5}
        path="float4"
        top="70%"
        left="65%"
      />

      {/* Animations */}
      <style jsx>{`
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, 40px); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-40px, 30px); }
        }
        @keyframes float3 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(40px, -30px); }
        }
        @keyframes float4 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-30px, -40px); }
        }
      `}</style>
    </div>
  );
};

// ===================== Hero =====================
const Hero = () => {
  return (
    <div className="w-full">
      <div className="mx-auto grid grid-cols-1 px-4 lg:px-0 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-6">
          <p className="text-5xl font-semibold text-slate-900 dark:text-white leading-tight">
            Complete Tech Interview Preparation Hub
          </p>

          <p className="text-lg text-slate-600 dark:text-slate-300">
            Master DSA, System Design, and Core CS subjects with personalized
            learning paths, expert videos, and focused practice.
          </p>

          <Link href="/features">
            <MorphyButton size="lg">Get Started</MorphyButton>
          </Link>
        </div>

        <div className="h-[500px]">
          <CodeEditor />
        </div>
      </div>
    </div>
  );
};

export default Hero;
