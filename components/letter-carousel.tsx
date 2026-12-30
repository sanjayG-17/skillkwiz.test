"use client";
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

interface CarouselSlide {
  title: string;
  image: string;
}

const slides: CarouselSlide[] = [
  {
    title: "Skill Assessment",
    image: "/images/homepage/Carousel/Drivers License.jpg",
  },
  {
    title: "Quiz Excellence",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
  },
  {
    title: "Learning Journey",
    image: "/images/homepage/Carousel/Secure Center.jpg",
  },
  {
    title: "Hiring Simplified",
    image: "/images/homepage/Carousel/Skill Library.jpg",
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? "100%" : "-100%",
    opacity: 0.9,
  }),
  center: {
    x: "0%",
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? "-100%" : "100%",
    opacity: 0.9,
  }),
};

const AUTO_INTERVAL = 5000;

export default function LetterCarousel() {
  const [[currentSlide, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);

  const paginate = useCallback((newDirection: number) => {
    setSlide(([prev]) => {
      const next = (prev + newDirection + slides.length) % slides.length;
      return [next, newDirection];
    });
  }, []);

  const goToSlide = (index: number) => {
    if (index === currentSlide) return;
    setSlide(([prev]) => [index, index > prev ? 1 : -1]);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => paginate(1), AUTO_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, currentSlide, paginate]);

  const activeSlide = slides[currentSlide];

  return (
    <div
      className="relative w-full overflow-hidden bg-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative h-[62vh] sm:h-[72vh] md:h-[calc(100vh-96px)] min-h-[420px] max-h-[820px] w-full">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.5, ease: "easeInOut" },
            }}
            className="absolute inset-0 w-full h-full bg-white will-change-transform"
          >
            {/* Full Crisp Image */}
            <Image
              src={activeSlide.image}
              alt={activeSlide.title}
              fill
              sizes="100vw"
              className="object-cover object-center"
              priority={currentSlide === 0}
            />

            {/* Floating Left-Aligned Gradient Title */}
            <motion.h1
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 inline-block mt-4 sm:mt-5 md:mt-6 ml-6 sm:ml-10 md:ml-16 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-[#2563eb] via-[#6b7a90] to-[#facc15] bg-clip-text text-transparent select-none"
            >
              {activeSlide.title}
            </motion.h1>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => paginate(-1)}
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 hover:scale-110 active:scale-95 p-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 z-20"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5 text-[#00418d]" />
      </button>
      <button
        onClick={() => paginate(1)}
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 hover:scale-110 active:scale-95 p-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 z-20"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5 text-[#00418d]" />
      </button>

      {/* Bottom Pill Pagination Dots */}
      <div className="absolute bottom-5 left-0 right-0 flex justify-center items-center gap-2.5 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-500 ring-1 ring-white/80 ${
              index === currentSlide
                ? "bg-[#f73e5d] w-8 shadow-sm"
                : "bg-gray-300/90 w-2.5 hover:bg-gray-400"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
