"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { Mail, Lock, Eye, EyeOff, User, Building2, ArrowRight } from "lucide-react";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const role = params.get("role");
    if (role === "employer" || role === "employee") {
      setUserType(role);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(userType);
  };

  return (
    <div className="text-white">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
          Welcome back
        </h1>
        <p className="text-sm text-blue-200/75">
          Sign in to your {userType} account to continue
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Segmented User Type Toggle */}
        <div className="grid grid-cols-2 p-1 rounded-xl bg-white/5 border border-white/10">
          <button
            type="button"
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
              userType === "employee"
                ? "bg-gradient-to-r from-[#0055b8] to-[#0088cc] text-white shadow-md shadow-blue-900/40"
                : "text-blue-200/75 hover:text-white"
            }`}
          >
            <User className="w-4 h-4" />
            Employee
          </button>
          <button
            type="button"
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
              userType === "employer"
                ? "bg-gradient-to-r from-[#0055b8] to-[#0088cc] text-white shadow-md shadow-blue-900/40"
                : "text-blue-200/75 hover:text-white"
            }`}
          >
            <Building2 className="w-4 h-4" />
            Employer
          </button>
        </div>

        {/* Email Field */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium uppercase tracking-wider text-blue-100/80 mb-2"
          >
            Email Address
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <Mail className="w-4 h-4 text-blue-200/50 group-focus-within:text-cyan-400 transition-colors" />
            </div>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full bg-white/[0.06] border border-white/15 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-blue-200/40 focus:outline-none focus:border-cyan-400/80 focus:ring-2 focus:ring-cyan-400/20 focus:bg-white/[0.09] transition-all"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="password"
              className="block text-xs font-medium uppercase tracking-wider text-blue-100/80"
            >
              Password
            </label>
            <a
              href="#"
              className="text-xs text-cyan-300 hover:text-cyan-200 transition-colors"
            >
              Forgot password?
            </a>
          </div>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <Lock className="w-4 h-4 text-blue-200/50 group-focus-within:text-cyan-400 transition-colors" />
            </div>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-white/[0.06] border border-white/15 rounded-xl pl-10 pr-11 py-3 text-sm text-white placeholder-blue-200/40 focus:outline-none focus:border-cyan-400/80 focus:ring-2 focus:ring-cyan-400/20 focus:bg-white/[0.09] transition-all"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-blue-200/50 hover:text-white transition-colors"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="group w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#f73e5d] to-[#e63352] hover:from-[#ff4b6a] hover:to-[#f73e5d] text-white font-semibold text-sm shadow-lg shadow-[#f73e5d]/25 hover:shadow-[#f73e5d]/40 transition-all duration-300 flex items-center justify-center gap-2 mt-2"
        >
          <span>Sign In as {userType === "employee" ? "Employee" : "Employer"}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Sign Up Link */}
        <p className="text-center text-sm text-blue-200/75 pt-2">
          Don&apos;t have an account?{" "}
          <a
            href="#"
            className="text-[#f6c648] hover:text-yellow-300 font-semibold hover:underline transition-colors"
          >
            Sign Up
          </a>
        </p>
      </form>
    </div>
  );
}
