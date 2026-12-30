"use client";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Full-Screen Hero Slider */}
      <section className="relative w-full" style={{ zIndex: 1 }}>
        <LetterCarousel />
      </section>

      {/* SkillKwiz Tag - Positioned cleanly below the slider */}
      <div className="relative bg-white pt-6 pb-2" style={{ zIndex: 3 }}>
        <div className="bg-[#f6c648] text-[#00418d] py-4 px-6 inline-block transform skew-x-12 -ml-4 shadow-md">
          <div className="transform -skew-x-12">
            <h2 className="text-xl font-bold">
              SkillKwiz – Verified Skills, Simplified Hiring
            </h2>
          </div>
        </div>
      </div>

      {/* Rest of the content */}
      <div className="bg-white relative" style={{ zIndex: 3 }}>
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
