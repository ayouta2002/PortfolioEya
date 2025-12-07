"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="relative group">
      <button className="flex items-center space-x-2 text-gray-300 hover:text-cyan-400 transition-all duration-300 px-3 py-2 rounded-lg hover:bg-white/5">
        <Globe size={20} />
        <span className="font-medium uppercase">{language}</span>
      </button>
      <div className="absolute right-0 top-full mt-2 w-36 glass rounded-lg border border-white/10 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 overflow-hidden">
        <button
          onClick={() => setLanguage("fr")}
          className={`w-full text-left px-4 py-2 text-sm rounded-t-lg transition-all ${
            language === "fr"
              ? "bg-cyan-500/20 text-cyan-400"
              : "text-gray-300 hover:text-cyan-400 hover:bg-white/5"
          }`}
        >
          Français
        </button>
        <button
          onClick={() => setLanguage("en")}
          className={`w-full text-left px-4 py-2 text-sm transition-all ${
            language === "en"
              ? "bg-cyan-500/20 text-cyan-400"
              : "text-gray-300 hover:text-cyan-400 hover:bg-white/5"
          }`}
        >
          English
        </button>
        <button
          onClick={() => setLanguage("de")}
          className={`w-full text-left px-4 py-2 text-sm rounded-b-lg transition-all ${
            language === "de"
              ? "bg-cyan-500/20 text-cyan-400"
              : "text-gray-300 hover:text-cyan-400 hover:bg-white/5"
          }`}
        >
          Deutsch
        </button>
      </div>
    </div>
  );
}

