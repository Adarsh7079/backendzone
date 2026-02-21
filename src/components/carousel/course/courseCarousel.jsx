"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent, CardTitle } from "../../ui/card";

const CourseCarousel = () => {
  const [categories, setCategories] = useState([]);
  const [api, setApi] = useState(null);
  const [showArrows, setShowArrows] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/problems", { cache: "no-store" });
        const json = await response.json();
        if (!response.ok || !json.success || !Array.isArray(json.problems)) return;

        if (!active) return;
        setCategories(json.problems);
      } catch {
        if (!active) return;
        setCategories([]);
      }
    };

    fetchCategories();
    return () => {
      active = false;
    };
  }, []);

  const uniqueCategories = useMemo(() => {
    const map = new Map();
    categories.forEach((item) => {
      const category = String(item?.category || "").trim();
      if (!category) return;
      if (!map.has(category.toLowerCase())) {
        map.set(category.toLowerCase(), category);
      }
    });
    return Array.from(map.values());
  }, [categories]);

  useEffect(() => {
    if (!api) return;

    const updateArrowVisibility = () => {
      setShowArrows(api.canScrollPrev() || api.canScrollNext());
    };

    updateArrowVisibility();
    api.on("reInit", updateArrowVisibility);
    api.on("select", updateArrowVisibility);

    return () => {
      api.off("reInit", updateArrowVisibility);
      api.off("select", updateArrowVisibility);
    };
  }, [api, uniqueCategories.length]);

  return (
    <Carousel className=" " setApi={setApi}>
      <CarouselContent className="">
        {uniqueCategories.map((category, index) => {
          return (
            <Link
              href={{ pathname: "/alldsa", query: { category } }}
              key={`${category}-${index}`}
            >
              <CarouselItem
                className=" md:basis-1/2 lg:basis-1/4  p-4 transition-transform duration-300 ease-out hover:scale-110 will-change-transform ">
                <div className="">
                  <Card
                    className="w-[280px] h-[220px] border-white bg-gray-200/50 backdrop-blur-md border border-white/30 shadow-lg rounded-[50px]">
                    <CardContent className="flex flex-col gap-5">
                      <div className=" bg-gray-200/100  w-full h-[120px] flex items-center justify-center rounded-[40px]">
                        <img className=" w-[100px] h-[100px]"
                          src="https://www.clipartmax.com/png/middle/115-1153350_maintenance-system-logo.png" alt="" />
                      </div>
                      <div className=" flex items-center justify-center">
                        <CardTitle className=" text-xl font-bold">{category}</CardTitle>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            </Link>
          );
        })}
      </CarouselContent>
      {showArrows ? <CarouselPrevious /> : null}
      {showArrows ? <CarouselNext /> : null}
    </Carousel>
  );
};

export default CourseCarousel;
