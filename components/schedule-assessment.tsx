"use client";

import { useState, useMemo } from "react";
import {
  Info,
  Calendar as CalendarIcon,
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface Company {
  id: string;
  name: string;
  skills: string;
  logo: React.ReactNode;
}

const companies: Company[] = [
  {
    id: "microsoft",
    name: "Microsoft",
    skills: "C#, SQL Server, Web2.0, and React",
    logo: (
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="9.5" height="9.5" fill="#F25022" rx="1" />
        <rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00" rx="1" />
        <rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF" rx="1" />
        <rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900" rx="1" />
      </svg>
    ),
  },
  {
    id: "google",
    name: "Google",
    skills: "Go, Kubernetes, BigQuery, and TypeScript",
    logo: (
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </svg>
    ),
  },
  {
    id: "amazon",
    name: "Amazon",
    skills: "AWS, Java, DynamoDB, and System Design",
    logo: (
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#FF9900"
          d="M3.5 16.5c4.6 3.4 10.6 3.8 15.6.9.5-.3.1-1-.4-.8-4.5 1.9-10 1.6-14.4-1-.4-.3-1.1.5-.8.9z"
        />
        <path
          fill="#FF9900"
          d="M20.2 15.7c-.4-.5-2.5-.2-3.5-.1-.3 0-.4-.2-.1-.4 1.7-1.2 4.5-.8 4.8-.4.3.4-.1 3.2-1.7 4.5-.2.2-.5.1-.4-.2.4-.9 1.2-2.9.9-3.4z"
        />
        <text
          x="12"
          y="14"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="13"
          fontWeight="bold"
          fontFamily="Arial, sans-serif"
        >
          a
        </text>
      </svg>
    ),
  },
  {
    id: "facebook",
    name: "Facebook",
    skills: "React, GraphQL, Hack, and Distributed Systems",
    logo: (
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
        <path
          fill="#FFFFFF"
          d="M13.5 19.5v-6.7h2.25l.34-2.6h-2.59V8.54c0-.75.21-1.26 1.29-1.26h1.38V4.95c-.24-.03-1.06-.1-2.01-.1-1.99 0-3.35 1.21-3.35 3.44v1.91H8.55v2.6h2.26v6.7h2.69z"
        />
      </svg>
    ),
  },
  {
    id: "apple",
    name: "Apple",
    skills: "Swift, SwiftUI, Objective-C, and CoreData",
    logo: (
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#FFFFFF"
          d="M17.05 12.53c-.02-2.03 1.66-3.01 1.74-3.06-.95-1.39-2.43-1.58-2.95-1.6-1.25-.13-2.45.74-3.09.74-.64 0-1.62-.72-2.67-.7-1.37.02-2.63.8-3.33 2.02-1.42 2.46-.36 6.1 1.02 8.1.68.98 1.48 2.08 2.54 2.04 1.02-.04 1.41-.66 2.64-.66 1.23 0 1.58.66 2.66.64 1.1-.02 1.79-1 2.46-1.98.78-1.13 1.1-2.23 1.11-2.29-.02-.01-2.11-.81-2.13-3.25zM15 6.4c.56-.68.94-1.62.84-2.56-.81.03-1.79.54-2.37 1.22-.52.6-.97 1.56-.85 2.48.9.07 1.82-.46 2.38-1.14z"
        />
      </svg>
    ),
  },
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const MINUTE_OPTIONS = [0, 15, 30, 45];
const HOUR_OPTIONS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatDate(date: Date) {
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${mm} / ${dd} / ${yyyy}`;
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function to24Hour(hour12: number, period: "AM" | "PM") {
  if (period === "AM") return hour12 === 12 ? 0 : hour12;
  return hour12 === 12 ? 12 : hour12 + 12;
}

export default function ScheduleAssessment() {
  const now = useMemo(() => new Date(), []);
  const tomorrow = useMemo(() => {
    const d = startOfDay(new Date());
    d.setDate(d.getDate() + 1);
    return d;
  }, []);

  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [country, setCountry] = useState("India");
  const [zipCode, setZipCode] = useState("110001");
  const [centre, setCentre] = useState("Centre 1");

  // Date picker state (strictly future dates: tomorrow onwards)
  const [selectedDate, setSelectedDate] = useState<Date>(tomorrow);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [viewYear, setViewYear] = useState(tomorrow.getFullYear());
  const [viewMonth, setViewMonth] = useState(tomorrow.getMonth());

  // Time picker state
  const [selectedHour, setSelectedHour] = useState(10);
  const [selectedMinute, setSelectedMinute] = useState(0);
  const [selectedPeriod, setSelectedPeriod] = useState<"AM" | "PM">("AM");
  const [clockOpen, setClockOpen] = useState(false);

  // Thank you modal state
  const [showThankYou, setShowThankYou] = useState(false);

  const activeCompany =
    companies.find((c) => c.id === selectedCompany) ?? companies[0];

  const todayStart = startOfDay(now);

  // Calendar grid generation
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOffset = new Date(viewYear, viewMonth, 1).getDay();
  const calendarCells: (Date | null)[] = [
    ...Array.from({ length: firstDayOffset }, () => null),
    ...Array.from(
      { length: daysInMonth },
      (_, i) => new Date(viewYear, viewMonth, i + 1)
    ),
  ];

  const canGoPrevMonth =
    viewYear > tomorrow.getFullYear() ||
    (viewYear === tomorrow.getFullYear() && viewMonth > tomorrow.getMonth());

  const handlePrevMonth = () => {
    if (!canGoPrevMonth) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  // Analog clock angles
  const hourAngle = ((selectedHour % 12) + selectedMinute / 60) * 30;
  const minuteAngle = selectedMinute * 6;
  const formattedTime = `${String(selectedHour).padStart(2, "0")}:${String(
    selectedMinute
  ).padStart(2, "0")} ${selectedPeriod}`;

  // Ensure time check helper (future dates always valid; if somehow today, disable past times)
  const isTimePast = (h: number, m: number, p: "AM" | "PM") => {
    if (!isSameDay(selectedDate, todayStart)) return false;
    const candidate = new Date(selectedDate);
    candidate.setHours(to24Hour(h, p), m, 0, 0);
    return candidate.getTime() <= Date.now();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCalendarOpen(false);
    setClockOpen(false);
    setShowThankYou(true);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">
        Schedule Assessment
      </h1>
      <p className="text-center text-gray-200 mb-6">
        Register for your preferred skill assessment slot
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Message */}
        <p className="text-center text-lg">
          Great!! Multiple employers have authorized you to take a skill
          assessment with SkillKwiz. Choose one — you can revisit this page to
          schedule for others.
        </p>

        {/* Company Selection with Logos */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {companies.slice(0, 3).map((company) => {
              const isSelected = selectedCompany === company.id;
              return (
                <button
                  type="button"
                  key={company.id}
                  onClick={() => setSelectedCompany(company.id)}
                  className={`flex items-center justify-center gap-3 rounded-lg px-4 py-3.5 text-white font-medium transition-all duration-200 ${
                    isSelected
                      ? "bg-[#2a3b5c] border-2 border-green-400 shadow-lg shadow-green-900/30"
                      : "bg-[#333333] border-2 border-transparent hover:bg-[#444444]"
                  }`}
                >
                  {company.logo}
                  <span>{company.name}</span>
                  <span
                    className={`ml-auto w-3 h-3 rounded-full ${
                      isSelected ? "bg-green-400" : "bg-gray-500"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {companies.slice(3).map((company) => {
              const isSelected = selectedCompany === company.id;
              return (
                <button
                  type="button"
                  key={company.id}
                  onClick={() => setSelectedCompany(company.id)}
                  className={`flex items-center justify-center gap-3 rounded-lg px-4 py-3.5 text-white font-medium transition-all duration-200 ${
                    isSelected
                      ? "bg-[#2a3b5c] border-2 border-green-400 shadow-lg shadow-green-900/30"
                      : "bg-[#333333] border-2 border-transparent hover:bg-[#444444]"
                  }`}
                >
                  {company.logo}
                  <span>{company.name}</span>
                  <span
                    className={`ml-auto w-3 h-3 rounded-full ${
                      isSelected ? "bg-green-400" : "bg-gray-500"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-[#2d5184]/80 border border-white/10 rounded-lg p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-cyan-300 mt-0.5 shrink-0" />
          <p className="text-sm sm:text-base">
            <strong>{activeCompany.name}</strong> has authorized you to take an
            assessment for {activeCompany.skills}.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <label className="block mb-2 text-sm font-medium">
              Select Country
            </label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            >
              <option>India</option>
              <option>United States</option>
              <option>United Kingdom</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Select Zip Code
            </label>
            <select
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            >
              <option>110001</option>
              <option>110002</option>
              <option>560041</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Select Testing Centre
            </label>
            <select
              value={centre}
              onChange={(e) => setCentre(e.target.value)}
              className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            >
              <option>Centre 1</option>
              <option>Centre 2</option>
              <option>Centre 3</option>
            </select>
          </div>

          {/* Date & Time Pickers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Future-Only Calendar Date Picker */}
            <div className="relative">
              <label className="block mb-2 text-sm font-medium">
                Select a Date
              </label>
              <button
                type="button"
                onClick={() => {
                  setCalendarOpen((prev) => !prev);
                  setClockOpen(false);
                }}
                className="w-full flex items-center justify-between bg-[#333333] hover:bg-[#3d3d3d] rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-colors"
              >
                <span>{formatDate(selectedDate)}</span>
                <CalendarIcon className="w-5 h-5 text-cyan-300" />
              </button>

              {calendarOpen && (
                <div className="mt-2 absolute left-0 right-0 z-30 bg-[#0d1f40] border border-white/15 rounded-xl p-4 shadow-2xl">
                  <div className="flex items-center justify-between mb-3">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      disabled={!canGoPrevMonth}
                      className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      aria-label="Previous month"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-semibold">
                      {MONTHS[viewMonth]} {viewYear}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                      aria-label="Next month"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 mb-1 text-center text-[11px] text-blue-200/70">
                    {WEEKDAYS.map((day) => (
                      <div key={day} className="py-1">
                        {day}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {calendarCells.map((cell, idx) => {
                      if (!cell) return <div key={`empty-${idx}`} />;
                      const isPastOrToday = cell.getTime() <= todayStart.getTime();
                      const isSelected = isSameDay(cell, selectedDate);
                      return (
                        <button
                          type="button"
                          key={cell.toISOString()}
                          disabled={isPastOrToday}
                          onClick={() => {
                            setSelectedDate(cell);
                            setCalendarOpen(false);
                          }}
                          className={`h-8 rounded-lg text-xs font-medium transition-colors ${
                            isSelected
                              ? "bg-[#4ECDC4] text-[#07152e] font-bold"
                              : isPastOrToday
                              ? "text-white/25 cursor-not-allowed line-through"
                              : "hover:bg-white/15 text-white"
                          }`}
                        >
                          {cell.getDate()}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-[11px] text-blue-200/60 text-center">
                    Only future dates are available
                  </p>
                </div>
              )}
            </div>

            {/* Interactive Clock Time Picker */}
            <div className="relative">
              <label className="block mb-2 text-sm font-medium">
                Select Time
              </label>
              <button
                type="button"
                onClick={() => {
                  setClockOpen((prev) => !prev);
                  setCalendarOpen(false);
                }}
                className="w-full flex items-center justify-between bg-[#333333] hover:bg-[#3d3d3d] rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-colors"
              >
                <span>{formattedTime}</span>
                <Clock className="w-5 h-5 text-cyan-300" />
              </button>

              {clockOpen && (
                <div className="mt-2 absolute left-0 right-0 z-30 bg-[#0d1f40] border border-white/15 rounded-xl p-4 shadow-2xl space-y-4">
                  {/* Live Analog Clock Dial */}
                  <div className="flex items-center justify-center">
                    <svg
                      viewBox="0 0 120 120"
                      className="w-28 h-28"
                      aria-hidden="true"
                    >
                      <circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="#132952"
                        stroke="#4ECDC4"
                        strokeWidth="2.5"
                      />
                      {[...Array(12)].map((_, i) => {
                        const angle = (i * 30 - 90) * (Math.PI / 180);
                        const x1 = 60 + 44 * Math.cos(angle);
                        const y1 = 60 + 44 * Math.sin(angle);
                        const x2 = 60 + 49 * Math.cos(angle);
                        const y2 = 60 + 49 * Math.sin(angle);
                        return (
                          <line
                            key={i}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke="rgba(255,255,255,0.45)"
                            strokeWidth={i % 3 === 0 ? "2.5" : "1.5"}
                            strokeLinecap="round"
                          />
                        );
                      })}
                      {/* Hour hand */}
                      <line
                        x1="60"
                        y1="60"
                        x2="60"
                        y2="32"
                        stroke="#FFFFFF"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        transform={`rotate(${hourAngle} 60 60)`}
                      />
                      {/* Minute hand */}
                      <line
                        x1="60"
                        y1="60"
                        x2="60"
                        y2="20"
                        stroke="#4ECDC4"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        transform={`rotate(${minuteAngle} 60 60)`}
                      />
                      <circle cx="60" cy="60" r="4" fill="#f73e5d" />
                    </svg>
                  </div>

                  {/* Hour selector */}
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-blue-200/70 mb-1.5">
                      Hour
                    </p>
                    <div className="grid grid-cols-6 gap-1">
                      {HOUR_OPTIONS.map((h) => {
                        const disabled = isTimePast(
                          h,
                          selectedMinute,
                          selectedPeriod
                        );
                        return (
                          <button
                            type="button"
                            key={h}
                            disabled={disabled}
                            onClick={() => setSelectedHour(h)}
                            className={`py-1.5 rounded-md text-xs font-medium transition-colors ${
                              selectedHour === h
                                ? "bg-[#4ECDC4] text-[#07152e] font-bold"
                                : disabled
                                ? "text-white/25 cursor-not-allowed"
                                : "bg-white/5 hover:bg-white/15"
                            }`}
                          >
                            {h}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Minute & AM/PM selectors */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-blue-200/70 mb-1.5">
                        Minute
                      </p>
                      <div className="grid grid-cols-4 gap-1">
                        {MINUTE_OPTIONS.map((m) => (
                          <button
                            type="button"
                            key={m}
                            onClick={() => setSelectedMinute(m)}
                            className={`py-1.5 rounded-md text-xs font-medium transition-colors ${
                              selectedMinute === m
                                ? "bg-[#4ECDC4] text-[#07152e] font-bold"
                                : "bg-white/5 hover:bg-white/15"
                            }`}
                          >
                            {String(m).padStart(2, "0")}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-blue-200/70 mb-1.5">
                        Period
                      </p>
                      <div className="grid grid-cols-2 gap-1">
                        {(["AM", "PM"] as const).map((period) => (
                          <button
                            type="button"
                            key={period}
                            onClick={() => setSelectedPeriod(period)}
                            className={`py-1.5 rounded-md text-xs font-medium transition-colors ${
                              selectedPeriod === period
                                ? "bg-[#f73e5d] text-white font-bold"
                                : "bg-white/5 hover:bg-white/15"
                            }`}
                          >
                            {period}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setClockOpen(false)}
                    className="w-full py-2 rounded-lg bg-[#4ECDC4] text-[#07152e] text-xs font-semibold hover:opacity-90 transition-opacity"
                  >
                    Done ({formattedTime})
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-4">
          <button
            type="submit"
            className="px-20 py-3 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-95 shadow-lg transition-all"
          >
            Submit
          </button>
        </div>
      </form>

      {/* Immediate Thank You Popup Modal */}
      <AnimatePresence>
        {showThankYou && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
            onClick={() => setShowThankYou(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl bg-[#0d1f40] border border-white/15 p-8 text-center text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setShowThankYou(false)}
                aria-label="Close"
                className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mx-auto mb-5 w-16 h-16 rounded-full bg-green-500/20 border border-green-400/40 flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9 text-green-400" />
              </div>

              <h2 className="text-2xl font-bold mb-2">Thank You!</h2>
              <p className="text-sm text-blue-100/85 mb-6">
                Your skill assessment with{" "}
                <strong className="text-white">{activeCompany.name}</strong> has
                been scheduled successfully.
              </p>

              <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-left text-sm space-y-2 mb-6">
                <div className="flex justify-between">
                  <span className="text-blue-200/70">Company</span>
                  <span className="font-medium flex items-center gap-2">
                    {activeCompany.logo}
                    {activeCompany.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200/70">Location</span>
                  <span className="font-medium">
                    {centre}, {country}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200/70">Date</span>
                  <span className="font-medium">{formatDate(selectedDate)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200/70">Time</span>
                  <span className="font-medium">{formattedTime}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowThankYou(false)}
                className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-90 transition-opacity"
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
