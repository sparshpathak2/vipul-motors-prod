"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Skeleton } from "./ui/skeleton";

// Define the banner structure
interface Banner {
  id: string;
  image: string;
  screen: "desktop" | "mobile";
  order: number;
  alt?: string;
}

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [loading, setLoading] = useState(true);

  // Define your banners here - update these paths based on your actual image files
  const banners: Banner[] = [
    // Desktop banners (aspect ratio: 1366/523)
    { id: "1", image: "/cd-7.jpg", screen: "desktop", order: 1, alt: "Banner 7" },
    { id: "2", image: "/cd-1.jpg", screen: "desktop", order: 2, alt: "Banner 1" },
    { id: "3", image: "/cd-2.jpg", screen: "desktop", order: 3, alt: "Banner 2" },
    { id: "4", image: "/cd-3.jpg", screen: "desktop", order: 4, alt: "Banner 3" },
    { id: "5", image: "/cd-4.jpg", screen: "desktop", order: 5, alt: "Banner 4" },
    { id: "6", image: "/cd-5.jpg", screen: "desktop", order: 6, alt: "Banner 5" },
    { id: "7", image: "/cd-6.jpg", screen: "desktop", order: 7, alt: "Banner 6" },
    
    // Mobile banners (aspect ratio: 360/283)
    { id: "1", image: "/cm-7.jpg", screen: "mobile", order: 1, alt: "Mobile Banner 7" },
    { id: "2", image: "/cm-1.jpg", screen: "mobile", order: 2, alt: "Mobile Banner 1" },
    { id: "3", image: "/cm-2.jpg", screen: "mobile", order: 3, alt: "Mobile Banner 2" },
    { id: "4", image: "/cm-3.jpg", screen: "mobile", order: 4, alt: "Mobile Banner 3" },
    { id: "5", image: "/cm-4.jpg", screen: "mobile", order: 5, alt: "Mobile Banner 4" },
    { id: "6", image: "/cm-5.jpg", screen: "mobile", order: 6, alt: "Mobile Banner 5" },
    { id: "7", image: "/cm-6.jpg", screen: "mobile", order: 7, alt: "Mobile Banner 6" },
  ];

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 640); // Tailwind's sm breakpoint
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // Simulate loading state (remove this if you don't need loading state)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500); // Simulate loading delay - adjust or remove as needed

    return () => clearTimeout(timer);
  }, []);

  // Filter images based on screen type
  const images = banners
    .filter((b) => b.screen === (isMobile ? "mobile" : "desktop"))
    .sort((a, b) => a.order - b.order) // ensure correct order
    .map((b) => ({
      src: b.image,
      alt: b.alt || `Slide ${b.order}`
    }));

  const nextSlide = () =>
    setCurrent((prev) => (images.length ? (prev + 1) % images.length : 0));
  
  const prevSlide = () =>
    setCurrent((prev) => (images.length ? (prev - 1 + images.length) % images.length : 0));

  useEffect(() => {
    if (!images.length) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, [images]);

  // Show skeleton while loading
  if (loading) {
    return (
      <div
        className={`relative w-full mx-auto overflow-hidden ${
          isMobile ? "aspect-[360/283]" : "aspect-[1366/523]"
        }`}
      >
        <Skeleton className="w-full h-full" />
      </div>
    );
  }

  // Show empty state if no images available
  if (!images.length) {
    return (
      <div className="w-full h-64 flex items-center justify-center bg-gray-100">
        <p className="text-gray-500">No banners available</p>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full mx-auto overflow-hidden ${
        isMobile ? "aspect-[360/283]" : "aspect-[1366/523]"
      }`}
    >
      {/* Carousel track */}
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{
          transform: `translateX(-${current * (100 / images.length)}%)`,
          width: `${images.length * 100}%`,
        }}
      >
        {images.map((image, idx) => (
          <div
            key={idx}
            className="relative"
            style={{ width: `${100 / images.length}%`, height: "100%" }}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Navigation buttons */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full shadow transition-all hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6 text-gray-800" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full shadow transition-all hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6 text-gray-800" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2 w-2 rounded-full transition-all ${
              current === idx ? "bg-blue-600 w-4" : "bg-gray-300"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
}