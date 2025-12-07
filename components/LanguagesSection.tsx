"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";

export default function LanguagesSection() {
  const { language } = useLanguage();
  const t = translations[language];

  const languages = [
    {
      name: "العربية",
      flag: "🇸🇦",
      level: "Native",
      levelKey: "native",
      proficiency: "C2",
    },
    {
      name: "Français",
      flag: "🇫🇷",
      level: "Fluent",
      levelKey: "fluent",
      proficiency: "C1",
    },
    {
      name: "English",
      flag: "🇬🇧",
      level: "Fluent",
      levelKey: "fluent",
      proficiency: "C1",
    },
    {
      name: "Deutsch",
      flag: "🇩🇪",
      level: "Beginner",
      levelKey: "beginner",
      proficiency: "A1",
    },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "native":
        return "from-purple-500 to-pink-500";
      case "fluent":
        return "from-cyan-500 to-blue-600";
      case "beginner":
        return "from-green-500 to-emerald-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold mb-6 text-cyan-400">
        {t.about.languages}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {languages.map((lang, index) => (
          <div
            key={index}
            className={`glass rounded-xl p-4 border border-cyan-400/20 hover:border-cyan-400/50 transition-all transform hover:scale-105 bg-gradient-to-br ${getLevelColor(
              lang.levelKey
            )} opacity-10 hover:opacity-20`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{lang.flag}</span>
                <div>
                  <p className="font-semibold text-white">{lang.name}</p>
                  <p className="text-xs text-gray-300">{lang.level}</p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${getLevelColor(
                lang.levelKey
              )} text-white text-xs font-bold`}>
                {lang.proficiency}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
