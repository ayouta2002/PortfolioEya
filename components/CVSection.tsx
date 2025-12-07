"use client";

import { Download, Briefcase, GraduationCap, FileText } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";

export default function CVSection() {
  const { language } = useLanguage();
  const t = translations[language];

  const downloadCV = () => {
    const link = document.createElement("a");
    const cvFileName = language === "fr" 
      ? "/CV_Eya_BenSlimane_fr.pdf" 
      : "/CV_Eya_BenSlimane_en.pdf";
    link.href = cvFileName;
    link.download = `CV_Eya_BenSlimane_${language}.pdf`;
    link.click();
  };

  return (
    <div className="glass rounded-2xl shadow-2xl p-8 md:p-12 max-w-4xl mx-auto border border-white/10 hover-lift relative z-20">
      {/* Download Button */}
      <div className="flex justify-end mb-8">
        <button
          onClick={downloadCV}
          className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 btn-glow font-semibold transform hover:scale-105"
        >
          <Download size={20} />
          <span>{t.cv.download}</span>
        </button>
      </div>

      {/* CV Content */}
      <div className="space-y-8">
        {/* Experience */}
        <div>
          <h3 className="text-2xl font-bold mb-6 flex items-center text-cyan-400">
            <Briefcase className="mr-3 text-cyan-400" size={28} />
            {t.cv.experience}
          </h3>
          <div className="space-y-6">
            <div className="border-l-4 border-cyan-500 pl-6 glass rounded-r-xl p-4 border border-cyan-400/20 hover:border-cyan-400/50 transition-all">
              <h4 className="font-semibold text-lg text-black mb-2">
                {t.experience.talan2025.position}
              </h4>
              <p className="text-black mb-3 font-medium">{t.experience.talan2025.company} | {t.experience.talan2025.period}</p>
              <p className="text-black mt-2">
                {t.experience.talan2025.description}
              </p>
              <ul className="text-black mt-3 ml-4 list-disc space-y-2 text-sm">
                {t.experience.talan2025.bullets.map((bullet, index) => (
                  <li key={index}>{bullet}</li>
                ))}
              </ul>
              <p className="text-black mt-4 text-xs font-semibold uppercase tracking-wider">
                {t.experience.talan2025.tech}
              </p>
              {t.experience.talan2025.attestation && (
                <div className="mt-4 flex items-center gap-2">
                  <a 
                    href="/attestation.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-all duration-300 text-sm font-semibold transform hover:scale-105"
                  >
                    <FileText size={16} />
                    {t.experience.talan2025.attestation}
                  </a>
                </div>
              )}
            </div>

            <div className="border-l-4 border-blue-500 pl-6 glass rounded-r-xl p-4 border border-blue-400/20 hover:border-blue-400/50 transition-all">
              <h4 className="font-semibold text-lg text-black mb-2">
                {t.experience.talan2024.position}
              </h4>
              <p className="text-black mb-3 font-medium">{t.experience.talan2024.company} | {t.experience.talan2024.period}</p>
              <p className="text-black mt-2">
                {t.experience.talan2024.description}
              </p>
              <ul className="text-black mt-3 ml-4 list-disc space-y-2 text-sm">
                {t.experience.talan2024.bullets.map((bullet, index) => (
                  <li key={index}>{bullet}</li>
                ))}
              </ul>
              <p className="text-black mt-4 text-xs font-semibold uppercase tracking-wider">
                {t.experience.talan2024.tech}
              </p>
              {t.experience.talan2024.attestation && (
                <div className="mt-4 flex items-center gap-2">
                  <a 
                    href="/attestation2024.jpeg" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-all duration-300 text-sm font-semibold transform hover:scale-105"
                  >
                    <FileText size={16} />
                    {t.experience.talan2024.attestation}
                  </a>
                </div>
              )}
            </div>

            <div className="border-l-4 border-pink-500 pl-6 glass rounded-r-xl p-4 border border-pink-400/20 hover:border-pink-400/50 transition-all">
              <h4 className="font-semibold text-lg text-black mb-2">
                {t.experience.designet.position}
              </h4>
              <p className="text-black mb-3 font-medium">{t.experience.designet.company} | {t.experience.designet.period}</p>
              <p className="text-black mt-2">
                {t.experience.designet.description}
              </p>
              <ul className="text-black mt-3 ml-4 list-disc space-y-2 text-sm">
                {t.experience.designet.bullets.map((bullet, index) => (
                  <li key={index}>{bullet}</li>
                ))}
              </ul>
              <p className="text-black mt-4 text-xs font-semibold uppercase tracking-wider">
                {t.experience.designet.tech}
              </p>
              {t.experience.designet.attestation && (
                <div className="mt-4 flex items-center gap-2">
                  <a 
                    href="/BIAT.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-lg transition-all duration-300 text-sm font-semibold transform hover:scale-105"
                  >
                    <FileText size={16} />
                    {t.experience.designet.attestation}
                  </a>
                </div>
              )}
            </div>

            <div className="border-l-4 border-yellow-500 pl-6 glass rounded-r-xl p-4 border border-yellow-400/20 hover:border-yellow-400/50 transition-all">
              <h4 className="font-semibold text-lg text-black mb-2">
                {t.experience.cst.position}
              </h4>
              <p className="text-black mb-3 font-medium">{t.experience.cst.company} | {t.experience.cst.period}</p>
              <p className="text-black mt-2">
                {t.experience.cst.description}
              </p>
              <ul className="text-black mt-3 ml-4 list-disc space-y-2 text-sm">
                {t.experience.cst.bullets.map((bullet, index) => (
                  <li key={index}>{bullet}</li>
                ))}
              </ul>
              <p className="text-black mt-4 text-xs font-semibold uppercase tracking-wider">
                {t.experience.cst.tech}
              </p>
              {t.experience.cst.attestation && (
                <div className="mt-4 flex items-center gap-2">
                  <p className="text-black text-sm font-semibold">
                    ✓ {t.experience.cst.attestation}
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Education */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold mb-6 flex items-center text-green-400">
            <GraduationCap className="mr-3 text-green-400" size={28} />
            {t.cv.education}
          </h3>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-6 glass rounded-r-xl p-4 border border-blue-400/20 hover:border-blue-400/50 transition-all">
              <h4 className="font-semibold text-lg text-blue-300 mb-2">
                {t.education.freemover.degree}
              </h4>
              <p className="text-blue-400 mb-2 font-medium">{t.education.freemover.school} | {t.education.freemover.period}</p>
              <p className="text-gray-200 mt-2 text-sm">
                {t.education.freemover.description}
              </p>
            </div>
            <div className="border-l-4 border-green-500 pl-6 glass rounded-r-xl p-4 border border-green-400/20 hover:border-green-400/50 transition-all">
              <h4 className="font-semibold text-lg text-green-300 mb-2">
                {t.education.esprit.degree}
              </h4>
              <p className="text-green-400 mb-2 font-medium">{t.education.esprit.school} | {t.education.esprit.period}</p>
              <p className="text-gray-200 mt-2 text-sm">
                {t.education.esprit.description}
              </p>
            </div>
            <div className="border-l-4 border-emerald-500 pl-6 glass rounded-r-xl p-4 border border-emerald-400/20 hover:border-emerald-400/50 transition-all">
              <h4 className="font-semibold text-lg text-emerald-300 mb-2">
                {t.education.sadiki.degree}
              </h4>
              <p className="text-emerald-400 mb-2 font-medium">{t.education.sadiki.school} | {t.education.sadiki.period}</p>
              <p className="text-gray-200 mt-2 text-sm">
                {t.education.sadiki.description}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

