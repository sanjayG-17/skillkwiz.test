"use client";

import { useState, useRef } from "react";
import { Edit, Camera, RotateCcw } from "lucide-react";

export default function EmployerProfile() {
  const [profileImage, setProfileImage] = useState<string>(
    "/placeholder-user.jpg"
  );
  const [isCustomPhoto, setIsCustomPhoto] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleOpenPicker = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setProfileImage(reader.result);
        setIsCustomPhoto(true);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleResetPhoto = () => {
    setProfileImage("/placeholder-user.jpg");
    setIsCustomPhoto(false);
  };

  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-white/10 rounded-lg p-6">
        {/* Editable Profile Picture */}
        <div className="relative group flex-shrink-0">
          <button
            type="button"
            onClick={handleOpenPicker}
            aria-label="Change profile picture"
            className="relative w-40 h-40 rounded-full overflow-hidden bg-gradient-to-b from-gray-300 to-gray-400 border-4 border-white/20 shadow-lg block focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profileImage}
              alt="Employer Profile"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-1 text-white text-xs font-medium">
              <Camera className="w-6 h-6" />
              <span>Change Photo</span>
            </div>
          </button>

          <button
            type="button"
            onClick={handleOpenPicker}
            title="Upload new profile photo"
            className="absolute bottom-2 right-2 w-10 h-10 rounded-full bg-[#00bcd4] hover:bg-[#00a5bb] text-white flex items-center justify-center shadow-lg border-2 border-[#0d1f40] transition-transform hover:scale-105"
          >
            <Camera className="w-4 h-4" />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-3">
            <h1 className="text-4xl font-bold mb-1">Robert Jane</h1>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleOpenPicker}
                className="inline-flex items-center gap-1.5 text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors"
              >
                <Camera className="w-3.5 h-3.5" />
                Change Photo
              </button>
              {isCustomPhoto && (
                <button
                  type="button"
                  onClick={handleResetPhoto}
                  title="Reset photo"
                  className="inline-flex items-center gap-1 text-xs bg-white/10 hover:bg-red-500/40 px-2.5 py-1.5 rounded-lg transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                aria-label="Edit profile"
                onClick={handleOpenPicker}
                className="text-white hover:text-blue-200 p-1"
              >
                <Edit className="w-5 h-5" />
              </button>
            </div>
          </div>

          <h2 className="text-2xl text-blue-100 mb-4">Amazon</h2>

          <div className="space-y-2">
            <p className="text-lg">
              <span className="font-medium">Department : </span>
              Human Resource
            </p>
            <p className="text-lg">
              <span className="font-medium">Contact No : </span>
              6380101407
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
