"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const revealTransition = (delay: number) => ({
  type: "spring" as const,
  stiffness: 65,
  damping: 18,
  mass: 0.9,
  delay,
});

const returnTransition = {
  type: "spring" as const,
  stiffness: 160,
  damping: 24,
  mass: 0.9,
  zIndex: { delay: 0.35 },
};

const liftHover = {
  y: -26,
  rotate: 0,
  scale: 1.06,
  zIndex: 30,
  filter: "drop-shadow(0 24px 32px rgba(0,0,0,0.22))",
  transition: {
    type: "spring" as const,
    stiffness: 180,
    damping: 24,
    mass: 0.9,
    zIndex: { duration: 0 },
  },
};

export default function AuthenticateSkillsSection() {
  const [frontCard, setFrontCard] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = (id: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setFrontCard(id);
  };

  const handleLeave = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setFrontCard(null), 350);
  };

  return (
    <section className="relative py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left side stacked images with cyan / teal / warm amber glow */}
          <div className="group relative w-full md:w-1/3 h-[400px] md:h-[500px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 z-0 opacity-50 group-hover:opacity-75 transition-opacity duration-700"
            >
              <div className="absolute top-6 left-0 w-56 h-56 rounded-full bg-gradient-to-br from-cyan-400/70 via-sky-500/50 to-transparent blur-3xl" />
              <div className="absolute bottom-8 right-2 w-56 h-56 rounded-full bg-gradient-to-tr from-amber-400/55 via-teal-400/50 to-transparent blur-3xl" />
              <div className="absolute inset-8 rounded-full bg-gradient-to-b from-teal-300/30 via-cyan-500/20 to-amber-300/25 blur-2xl" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 90, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={revealTransition(0.05)}
              className={`absolute top-0 left-0 w-[80%] h-[80%] ${
                frontCard === "s1" ? "z-30" : "z-10"
              }`}
              onMouseEnter={() => handleEnter("s1")}
              onMouseLeave={handleLeave}
            >
              <motion.div
                initial={{ y: 0, rotate: -6, scale: 1 }}
                animate={{
                  y: 0,
                  rotate: -6,
                  scale: 1,
                  filter: "drop-shadow(0 0 0 rgba(0,0,0,0))",
                }}
                transition={returnTransition}
                whileHover={liftHover}
                className="relative w-full h-full cursor-pointer will-change-transform"
              >
                <Image
                  src="/images/homepage/skills_1.png"
                  alt="Professional working at night"
                  width={350}
                  height={521}
                  className="object-contain w-full h-full"
                />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 110, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={revealTransition(0.2)}
              className={`absolute bottom-0 left-[10%] w-[80%] h-[80%] ${
                frontCard === "s2" ? "z-30" : "z-0"
              }`}
              onMouseEnter={() => handleEnter("s2")}
              onMouseLeave={handleLeave}
            >
              <motion.div
                initial={{ y: 0, rotate: -3, scale: 1 }}
                animate={{
                  y: 0,
                  rotate: -3,
                  scale: 1,
                  filter: "drop-shadow(0 0 0 rgba(0,0,0,0))",
                }}
                transition={returnTransition}
                whileHover={liftHover}
                className="relative w-full h-full cursor-pointer will-change-transform"
              >
                <Image
                  src="/images/homepage/skills_2.png"
                  alt="Professional in tech environment"
                  width={350}
                  height={521}
                  className="object-contain w-full h-full"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Center content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="w-full md:w-1/3 text-center my-8 md:my-0 z-20"
          >
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </motion.div>

          {/* Right side stacked images with pink / indigo / cyan / warm peach glow */}
          <div className="group relative w-full md:w-1/3 h-[400px] md:h-[500px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 z-0 opacity-50 group-hover:opacity-75 transition-opacity duration-700"
            >
              <div className="absolute top-6 right-0 w-56 h-56 rounded-full bg-gradient-to-bl from-cyan-400/65 via-pink-400/50 to-transparent blur-3xl" />
              <div className="absolute bottom-8 left-2 w-56 h-56 rounded-full bg-gradient-to-tr from-indigo-500/60 via-violet-500/45 to-orange-300/40 blur-3xl" />
              <div className="absolute inset-8 rounded-full bg-gradient-to-b from-rose-300/30 via-purple-400/25 to-blue-500/30 blur-2xl" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 90, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={revealTransition(0.12)}
              className={`absolute top-0 right-0 w-[80%] h-[80%] ${
                frontCard === "s3" ? "z-30" : "z-10"
              }`}
              onMouseEnter={() => handleEnter("s3")}
              onMouseLeave={handleLeave}
            >
              <motion.div
                initial={{ y: 0, rotate: 6, scale: 1 }}
                animate={{
                  y: 0,
                  rotate: 6,
                  scale: 1,
                  filter: "drop-shadow(0 0 0 rgba(0,0,0,0))",
                }}
                transition={returnTransition}
                whileHover={liftHover}
                className="relative w-full h-full cursor-pointer will-change-transform"
              >
                <Image
                  src="/images/homepage/skills_3.png"
                  alt="Professional at workstation"
                  width={350}
                  height={520}
                  className="object-contain w-full h-full"
                />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 110, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={revealTransition(0.28)}
              className={`absolute bottom-0 right-[10%] w-[80%] h-[80%] ${
                frontCard === "s4" ? "z-30" : "z-0"
              }`}
              onMouseEnter={() => handleEnter("s4")}
              onMouseLeave={handleLeave}
            >
              <motion.div
                initial={{ y: 0, rotate: 3, scale: 1 }}
                animate={{
                  y: 0,
                  rotate: 3,
                  scale: 1,
                  filter: "drop-shadow(0 0 0 rgba(0,0,0,0))",
                }}
                transition={returnTransition}
                whileHover={liftHover}
                className="relative w-full h-full cursor-pointer will-change-transform"
              >
                <Image
                  src="/images/homepage/skills_4.png"
                  alt="Business professional looking at digital interface"
                  width={350}
                  height={520}
                  className="object-contain w-full h-full"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
