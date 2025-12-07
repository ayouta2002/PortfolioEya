"use client";

import { useState, useEffect } from "react";
import { Menu, X, Mail, Linkedin, Github, ChevronDown } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import CVSection from "@/components/CVSection";
import LanguageSelector from "@/components/LanguageSelector";
import MusicPlayer from "@/components/MusicPlayer";
import LanguagesSection from "@/components/LanguagesSection";
import FloatingDevIcons from "@/components/FloatingDevIcons";
import Particles from "@/components/Particles";
import ScrollProgress from "@/components/ScrollProgress";
import TechBadge from "@/components/TechBadge";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";
import { projects } from "@/data/projects";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/useScrollAnimation";
import { useNavbarScroll } from "@/hooks/useNavbarScroll";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language } = useLanguage();
  const t = translations[language];
  const scrolled = useNavbarScroll();
  const [heroRef, heroVisible] = useScrollAnimation({ threshold: 0.2 });
  const [aboutRef, aboutVisible] = useScrollAnimation({ threshold: 0.2 });
  const [projectsRef, projectsVisible] = useScrollAnimation({ threshold: 0.1 });
  const [cvRef, cvVisible] = useScrollAnimation({ threshold: 0.2 });
  const [contactRef, contactVisible] = useScrollAnimation({ threshold: 0.2 });
  // Get translated projects first and reverse order to show latest first
  const translatedProjects = [...projects].reverse().map((project, index) => {
    const projectKeys = ["transperso", "mindlens", "sustainafood", "travelsafe", "etransfer"];
    const projectKey = projectKeys[index] as keyof typeof t.projects;
    if (projectKey && projectKey in t.projects) {
      const projectData = (t.projects[projectKey] as { title: string; description: string }) || project;
      return {
        ...project,
        title: projectData.title || project.title,
        description: projectData.description || project.description,
      };
    }
    return project;
  });

  const [projectsContainerRef, visibleProjects] = useStaggeredAnimation(projects.length, 0.1, 0.15);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-x-hidden">
      <ScrollProgress />
      <Particles />
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full glass-dark z-50 border-b border-white/10 shadow-lg transition-all duration-500 ${
        scrolled ? "nav-scroll backdrop-blur-xl bg-black/50" : ""
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold text-cyan-600 dark:text-cyan-400">
              Eya Ben Slimane
            </div>
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#accueil" className="text-gray-300 hover:text-cyan-400 transition-all duration-300 relative group transform hover:scale-110">
                {t.nav.home}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#apropos" className="text-gray-300 hover:text-cyan-400 transition-all duration-300 relative group transform hover:scale-110">
                {t.nav.about}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#projets" className="text-gray-300 hover:text-cyan-400 transition-all duration-300 relative group transform hover:scale-110">
                {t.nav.projects}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#cv" className="text-gray-300 hover:text-cyan-400 transition-all duration-300 relative group transform hover:scale-110">
                {t.nav.cv}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#contact" className="text-gray-300 hover:text-cyan-400 transition-all duration-300 relative group transform hover:scale-110">
                {t.nav.contact}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <LanguageSelector />
            </div>
            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-4">
              <LanguageSelector />
              <button
                onClick={toggleMenu}
                className="text-gray-300"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass-dark border-t border-white/10">
            <div className="px-4 py-2 space-y-2">
              <a href="#accueil" onClick={toggleMenu} className="block py-2 text-gray-300 hover:text-cyan-400 transition-all">
                {t.nav.home}
              </a>
              <a href="#apropos" onClick={toggleMenu} className="block py-2 text-gray-300 hover:text-cyan-400 transition-all">
                {t.nav.about}
              </a>
              <a href="#projets" onClick={toggleMenu} className="block py-2 text-gray-300 hover:text-cyan-400 transition-all">
                {t.nav.projects}
              </a>
              <a href="#cv" onClick={toggleMenu} className="block py-2 text-gray-300 hover:text-cyan-400 transition-all">
                {t.nav.cv}
              </a>
              <a href="#contact" onClick={toggleMenu} className="block py-2 text-gray-300 hover:text-cyan-400 transition-all">
                {t.nav.contact}
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section 
        id="accueil" 
        ref={heroRef}
        className={`pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden ${heroVisible ? 'fade-in-on-scroll visible' : 'fade-in-on-scroll'}`}
      >
        {/* Background photo on the left with smoothy effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Photo background on left */}
          <div className="absolute left-0 top-0 w-1/2 h-full opacity-50 dark:opacity-40">
            <img
              src="/eya__2_-removebg-preview.png"
              alt="Background"
              className="w-full h-full object-cover "
            />
          </div>
          {/* Gradient overlay for smoothy effect */}
          <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-white dark:via-slate-900/20 dark:to-slate-900"></div>
          
          {/* Subtle background elements */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-100 dark:bg-cyan-500/10 rounded-full blur-3xl opacity-70"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-100 dark:bg-blue-500/10 rounded-full blur-3xl opacity-70"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-slate-200 dark:bg-slate-700/10 rounded-full blur-3xl opacity-50"></div>

          {/* Floating Development Icons */}
          <FloatingDevIcons />
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          {/* Profile Photo */}
          <div className="flex justify-center mb-10">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-200 via-blue-200 to-slate-300 dark:from-cyan-500/20 dark:via-blue-500/20 dark:to-slate-500/20 blur-xl"></div>
              <img
                src="/eya1.png"
                alt="Eya Ben Slimane"
                className="relative w-48 h-48 md:w-56 md:h-56 rounded-full object-cover border-4 border-white dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300"
              />
            </div>
          </div>
          
          <h1 className={`text-5xl md:text-6xl font-bold mb-6 text-slate-800 dark:text-white ${heroVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            {t.hero.title}
          </h1>
          
          <p className={`text-xl md:text-2xl text-cyan-600 dark:text-cyan-400 mb-4 font-semibold ${heroVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
            {t.hero.subtitle}
          </p>
          
          <p className={`text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto ${heroVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
            {t.hero.description}
          </p>
          
          <div className={`flex justify-center space-x-4 flex-wrap gap-4 ${heroVisible ? 'animate-scale-in' : 'opacity-0'}`} style={{ animationDelay: '0.8s' }}>
            <a
              href="#projets"
              className="px-8 py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition-all duration-300 shadow-md hover:shadow-lg font-medium transform hover:scale-105"
            >
              {t.hero.viewProjects}
            </a>
            <a
              href="#cv"
              className="px-8 py-3 bg-white dark:bg-slate-800 text-cyan-600 dark:text-cyan-400 rounded-lg transition-all duration-300 border border-slate-200 dark:border-slate-700 hover:border-cyan-300 dark:hover:border-cyan-500 font-medium transform hover:scale-105"
            >
              {t.hero.myCV}
            </a>
          </div>
          
          <div className="mt-16 flex justify-center animate-bounce">
            <ChevronDown className="text-cyan-400 pulse-enhanced" size={32} />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section 
        id="apropos" 
        ref={aboutRef}
        className={`py-16 px-4 sm:px-6 lg:px-8 relative ${aboutVisible ? 'fade-in-on-scroll visible' : 'fade-in-on-scroll'}`}
      >
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-2xl p-8 md:p-12 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow duration-300">
          <h2 className="text-3xl font-bold text-center mb-8 text-slate-800 dark:text-white">
            {t.about.title}
          </h2>
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {t.about.description}
            </p>
            <div className="mt-12 space-y-8">
              {/* Stack Technique */}
              <div className="glass rounded-xl p-6 border border-cyan-400/20 hover:border-cyan-400/50 transition-all">
                <h3 className="text-2xl font-semibold mb-6 text-cyan-400 flex items-center gap-3">
                  <span className="text-3xl">⚡</span>
                  {t.about.techStack}
                </h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-cyan-300 mb-4 uppercase tracking-wider flex items-center gap-2">
                      <span className="text-lg">💻</span>
                      Languages
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      <TechBadge name="JavaScript" />
                      <TechBadge name="Python" />
                      <TechBadge name="Java" />
                      <TechBadge name="PHP" />
                      <TechBadge name="C++" />
                      <TechBadge name="HTML" />
                      <TechBadge name="CSS" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-cyan-300 mb-4 uppercase tracking-wider flex items-center gap-2">
                      <span className="text-lg">🎨</span>
                      {t.about.frontend}
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      <TechBadge name="React" />
                      <TechBadge name="Angular" />
                      <TechBadge name="Tailwind" />
                      <TechBadge name="Vue.js" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-cyan-300 mb-4 uppercase tracking-wider flex items-center gap-2">
                      <span className="text-lg">⚙️</span>
                      {t.about.backend}
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      <TechBadge name="Spring Boot" />
                      <TechBadge name="Laravel" />
                      <TechBadge name="Django" />
                      <TechBadge name="Symfony" />
                      <TechBadge name="Express" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-cyan-300 mb-4 uppercase tracking-wider flex items-center gap-2">
                      <span className="text-lg">🗄️</span>
                      Databases
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      <TechBadge name="MySQL" />
                      <TechBadge name="MongoDB" />
                      <TechBadge name="PostgreSQL" />
                      <TechBadge name="SQLite" />
                      <TechBadge name="Hive" />
                      <TechBadge name="H2" />
                      <TechBadge name="Data Warehouse" />

                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-cyan-300 mb-4 uppercase tracking-wider flex items-center gap-2">
                      <span className="text-lg">🚀</span>
                      {t.about.devops}
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      <TechBadge name="Docker" />
                      <TechBadge name="Git" />
                      <TechBadge name="Jenkins" />
                      <TechBadge name="CI/CD" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-cyan-300 mb-4 uppercase tracking-wider flex items-center gap-2">
                      <span className="text-lg">🎯</span>
                      Tools & Others
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      <TechBadge name="Qt Creator" />
                      <TechBadge name="Arduino" />
                      <TechBadge name="Postman" />
                      <TechBadge name="Adobe Suite" />
                      <TechBadge name="VS Code" />
                      <TechBadge name="Intellij" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Compétences et Certifications */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="glass rounded-xl p-6 border border-purple-400/20 hover:border-purple-400/50 transition-all">
                  <h3 className="text-xl font-semibold mb-4 text-purple-400">
                    {t.about.skills}
                  </h3>
                 <div className="flex flex-wrap gap-2">
  <span className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-sm border border-purple-400/30">Full Stack Development</span>
  <span className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-sm border border-purple-400/30">Microservices Architecture</span>
  <span className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-sm border border-purple-400/30">REST & GraphQL APIs</span>
  <span className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-sm border border-purple-400/30">Database Design & Optimization</span>
  <span className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-sm border border-purple-400/30">AI Integration & Chatbots</span>
  <span className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-sm border border-purple-400/30">DevOps, CI/CD & Docker</span>
  <span className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-sm border border-purple-400/30">Frontend Frameworks: React, Angular</span>
  <span className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-sm border border-purple-400/30">Backend Frameworks: Spring Boot, Django, Laravel</span>
  <span className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-sm border border-purple-400/30">Big Data: Hive & Data Warehouse Concepts</span>
  <span className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-sm border border-purple-400/30">Problem Solving & Clean Code</span>
</div>

                </div>
                <div className="glass rounded-xl p-6 border border-yellow-400/20 hover:border-yellow-400/50 transition-all">
                  <h3 className="text-xl font-semibold mb-4 text-yellow-400">
                    {t.about.certifications}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <span className="text-yellow-400 mr-3 text-lg">★</span>
                      <p className="text-gray-200 text-sm">
                        <a href="https://certs.hashgraphdev.com/303194d8-b6cd-4a35-8bbc-0c31a83dace0.pdf" target="_blank" rel="noopener noreferrer" className="text-yellow-300 hover:text-yellow-200 font-semibold underline">Hedera Developer Certification </a>
                        <span className="block text-gray-300 mt-1">November 2025</span>
                      </p>
                    </div>
                    <div className="flex items-start">
                      <span className="text-yellow-400 mr-3 text-lg">★</span>
                      <p className="text-gray-200 text-sm">
                        <a href="https://www.credly.com/badges/8ce137db-beb8-4859-8bf6-13ee2860c6b7/public_url" target="_blank" rel="noopener noreferrer" className="text-yellow-300 hover:text-yellow-200 font-semibold underline">AWS Academy Certification</a>
                        <span className="block text-gray-300 mt-1">November 2025</span>
                      </p>
                    </div>
                    <div className="flex items-start">
                      <span className="text-yellow-400 mr-3 text-lg">★</span>
                      <p className="text-gray-200 text-sm">
                        <a href="https://www.apollographql.com/tutorials/certifications/ad39e8bf-5953-4ca0-9c05-6847e7ea7ef4" target="_blank" rel="noopener noreferrer" className="text-yellow-300 hover:text-yellow-200 font-semibold underline">Apollo GraphQL - Graph Developer Associate</a>
                        <span className="block text-gray-300 mt-1">April 2025</span>
                      </p>
                    </div>
                    <div className="flex items-start">
                      <span className="text-yellow-400 mr-3 text-lg">★</span>
                      <p className="text-gray-200 text-sm">
                        <a href="https://www.credly.com/badges/58a07126-1c31-4b6d-b17e-7744cbb65e43/public_url" target="_blank" rel="noopener noreferrer" className="text-yellow-300 hover:text-yellow-200 font-semibold underline">CCNA: Switching, Routing and Wireless Essentials</a>
                        <span className="block text-gray-300 mt-1">July 2024</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Languages Section */}
              <div className="glass rounded-xl p-6 border border-cyan-400/20 hover:border-cyan-400/50 transition-all">
                <LanguagesSection />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section 
        id="projets" 
        ref={projectsRef}
        className={`py-20 px-4 sm:px-6 lg:px-8 relative ${projectsVisible ? 'fade-in-on-scroll visible' : 'fade-in-on-scroll'}`}
      >
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-4xl font-bold text-center mb-12 gradient-text ${projectsVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            {t.projects.title}
          </h2>
          <div ref={projectsContainerRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {translatedProjects.map((project, index) => (
              <div
                key={project.id}
                className={`${visibleProjects[index] ? 'stagger-item visible' : 'stagger-item'} h-full`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProjectCard project={project} translations={t.projects} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CV Section */}
      <section 
        id="cv" 
        ref={cvRef}
        className="py-20 px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold text-center mb-12 gradient-text">
            {t.cv.title}
          </h2>
          <div className="relative z-10">
            <CVSection />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        id="contact" 
        ref={contactRef}
        className={`py-20 px-4 sm:px-6 lg:px-8 relative ${contactVisible ? 'fade-in-on-scroll visible' : 'fade-in-on-scroll'}`}
      >
        <div className={`max-w-4xl mx-auto text-center glass rounded-2xl p-12 border border-white/10 ${contactVisible ? 'animate-scale-in' : 'opacity-0'}`}>
          <h2 className="text-4xl font-bold mb-12 gradient-text">
            {t.contact.title}
          </h2>
          <p className="text-xl text-cyan-300 mb-4 font-semibold">
            {t.contact.alwaysAvailable}
          </p>
          <p className="text-base text-purple-200 mb-10">
            {t.contact.location}
          </p>
          <div className="flex justify-center space-x-6 flex-wrap gap-6">
            <a
              href="mailto:benslimeneya25@gmail.com"
              className="p-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 transform hover:scale-125 btn-glow ripple-effect tilt-3d"
              aria-label="Email"
            >
              <Mail size={28} className="transition-transform duration-300 hover:rotate-12" />
            </a>
            <a
              href="https://www.linkedin.com/in/eya-benslimen-77bb15348/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-500 hover:to-purple-500 transition-all duration-300 shadow-lg hover:shadow-purple-500/50 transform hover:scale-125 btn-glow ripple-effect tilt-3d"
              aria-label="LinkedIn"
            >
              <Linkedin size={28} className="transition-transform duration-300 hover:rotate-12" />
            </a>
            <a
              href="https://github.com/ayouta2002"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-500 hover:to-purple-500 transition-all duration-300 shadow-lg hover:shadow-purple-500/50 transform hover:scale-125 btn-glow ripple-effect tilt-3d"
              aria-label="GitHub"
            >
              <Github size={28} className="transition-transform duration-300 hover:rotate-12" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="glass-dark border-t border-white/10 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white-400">
            © {new Date().getFullYear()} Eya Ben Slimane - Portfolio. {t.footer.rights}
          </p>
        </div>
      </footer>

      {/* Music Player */}
      <MusicPlayer />
    </div>
  );
}
