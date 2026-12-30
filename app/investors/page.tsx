import Link from "next/link";
import { TrendingUp, ShieldCheck, Globe2, Mail, Phone, MapPin } from "lucide-react";

const highlights = [
  {
    icon: ShieldCheck,
    title: "Secure Testing Centers",
    description:
      "Multi-layered biometric and content-aware proctoring delivers trusted, cheat-resistant skill verification for employers.",
    accent: "text-[#00418d] bg-[#c3dfff]/50",
  },
  {
    icon: TrendingUp,
    title: "Scalable Revenue Model",
    description:
      "Flexible credit-based pricing for growing teams alongside enterprise plans designed for high-volume technical hiring.",
    accent: "text-[#f73e5d] bg-[#f73e5d]/10",
  },
  {
    icon: Globe2,
    title: "Expanding Market Demand",
    description:
      "Built for organizations worldwide seeking objective, data-backed talent assessments instead of lengthy interview cycles.",
    accent: "text-[#b8860b] bg-[#f6c648]/25",
  },
];

export default function InvestorsPage() {
  return (
    <div className="bg-white min-h-[calc(100vh-96px)]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#00418d] via-[#062e66] to-[#041838] text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-white/10 border border-white/20 text-[#f6c648] mb-5">
            Investor Relations
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Building the Future of Verified Hiring
          </h1>
          <p className="text-blue-100/90 max-w-2xl mx-auto text-base md:text-lg leading-relaxed mb-8">
            SkillKwiz connects employers with authenticated talent through
            secure skill assessments and actionable hiring analytics.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:info@skillkwiz.com?subject=Investor%20Inquiry"
              className="inline-flex items-center gap-2 bg-[#f73e5d] hover:bg-[#ff4b6a] text-white font-semibold px-7 py-3 rounded-full transition-colors shadow-lg"
            >
              <Mail className="w-4 h-4" />
              Contact Investor Relations
            </a>
            <Link
              href="/about"
              className="inline-flex items-center bg-white/10 hover:bg-white/20 border border-white/25 text-white font-medium px-7 py-3 rounded-full transition-colors"
            >
              About SkillKwiz
            </Link>
          </div>
        </div>
      </section>

      {/* Why Invest */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#00418d] mb-3">
            Why SkillKwiz
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A focused platform addressing one of hiring&apos;s biggest challenges:
            verifying real-world candidate skills quickly and reliably.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-gray-100 rounded-xl p-7 shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${item.accent}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Investor Contact Card */}
      <section className="bg-gray-50 border-t border-gray-100 py-14 px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl font-bold text-[#00418d] mb-2">
              Get in Touch
            </h2>
            <p className="text-sm text-gray-600 max-w-md">
              For investor inquiries, partnerships, or company updates, reach out
              to our team directly.
            </p>
          </div>
          <div className="space-y-3 text-sm text-gray-700">
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#00418d] shrink-0" />
              <a
                href="mailto:info@skillkwiz.com"
                className="hover:text-[#00418d] hover:underline"
              >
                info@skillkwiz.com
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#00418d] shrink-0" />
              <a
                href="tel:+919740377330"
                className="hover:text-[#00418d] hover:underline"
              >
                +91-9740377330
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#00418d] shrink-0" />
              <span>5th Block, Jayanagar, Bangalore 560041</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
