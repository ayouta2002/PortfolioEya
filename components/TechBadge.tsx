"use client";

interface TechBadgeProps {
  name: string;
}

const techLogos: Record<string, { logo: string; bgColor: string; textColor: string }> = {
  React: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    bgColor: "bg-cyan-500/10",
    textColor: "text-cyan-300",
  },
  "Next.js": {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    bgColor: "bg-gray-500/10",
    textColor: "text-gray-300",
  },
  Angular: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
    bgColor: "bg-red-500/10",
    textColor: "text-red-300",
  },
  Tailwind: {
    logo: "https://cdn.simpleicons.org/tailwindcss/06B6D4",
    bgColor: "bg-cyan-500/10",
    textColor: "text-cyan-300",
  },
  "Node.js": {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    bgColor: "bg-green-500/10",
    textColor: "text-green-300",
  },
  Django: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
    bgColor: "bg-green-600/10",
    textColor: "text-green-400",
  },
  "Spring Boot": {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
    bgColor: "bg-green-500/10",
    textColor: "text-green-300",
  },
  Laravel: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg",
    bgColor: "bg-red-500/10",
    textColor: "text-red-300",
  },
  Python: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    bgColor: "bg-yellow-500/10",
    textColor: "text-yellow-300",
  },
  "Machine Learning": {
    logo: "https://cdn.simpleicons.org/tensorflow/FF6F00",
    bgColor: "bg-purple-500/10",
    textColor: "text-purple-300",
  },
  "Scikit-learn": {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikit-learn/scikit-learn-original.svg",
    bgColor: "bg-orange-500/10",
    textColor: "text-orange-300",
  },
  Docker: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    bgColor: "bg-blue-500/10",
    textColor: "text-blue-300",
  },
  Jenkins: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg",
    bgColor: "bg-gray-500/10",
    textColor: "text-gray-300",
  },
  "GitHub Actions": {
    logo: "https://cdn.simpleicons.org/githubactions/2088FF",
    bgColor: "bg-blue-500/10",
    textColor: "text-blue-300",
  },
  "CI/CD": {
    logo: "https://cdn.simpleicons.org/circleci/343434",
    bgColor: "bg-gray-500/10",
    textColor: "text-gray-300",
  },
};

export default function TechBadge({ name }: TechBadgeProps) {
  const tech = techLogos[name] || {
    logo: null,
    bgColor: "bg-cyan-500/10",
    textColor: "text-cyan-300",
  };

  return (
    <div className="group relative">
      <div
        className={`px-4 py-3 ${tech.bgColor} rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all duration-300 flex items-center gap-3 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20 transform hover:-translate-y-1 backdrop-blur-sm`}
      >
        {tech.logo ? (
          <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
            <img
              src={tech.logo}
              alt={name}
              className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
              loading="lazy"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
                const parent = target.parentElement;
                if (parent) {
                  parent.innerHTML = `<span class="text-xs font-bold ${tech.textColor}">${name[0]}</span>`;
                }
              }}
            />
          </div>
        ) : (
          <div className="w-6 h-6 rounded-md bg-cyan-400/20 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-cyan-300">{name[0]}</span>
          </div>
        )}
        <span className={`${tech.textColor} text-sm font-medium group-hover:font-semibold transition-all`}>
          {name}
        </span>
      </div>
    </div>
  );
}

