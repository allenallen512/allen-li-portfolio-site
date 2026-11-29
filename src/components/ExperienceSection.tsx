import { useEffect, useRef, useState } from "react";
import { experience, earlierExperience } from "../data/aboutData";
import SectionHeader from "./SectionHeader";

const ExperienceSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(0);

  // Same staggered fade-up as WorksSection
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          experience.forEach((_, i) => {
            setTimeout(() => setVisibleCount(i + 1), i * 300);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef}>
      <SectionHeader title="Experience" subtitle="Building solutions for problems that matter." />

      <div className="flex flex-col gap-16 md:gap-24">
        {experience.map((job, i) => (
          <div
            key={job.company}
            className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 ${i % 2 ? "md:flex-row-reverse" : ""}`}
            style={{
              opacity: visibleCount > i ? 1 : 0,
              transform: visibleCount > i ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.5s ease, transform 0.5s ease",
            }}
          >
            <div className="md:w-[40%] w-full">
              <h3 className="font-hanson text-3xl md:text-4xl text-white leading-tight">{job.role}</h3>
              <p className="mt-2 text-base font-semibold italic text-white/90">
                {job.company} <span className="text-white/40 not-italic">·</span> {job.dates}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-white/60 max-w-sm">{job.description}</p>
            </div>

            <a
              href={job.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${job.company} website`}
              className={`glass md:w-[60%] w-full order-first md:order-none h-[240px] md:h-[320px] overflow-hidden flex items-center justify-center transition-colors duration-200 hover:bg-white/10 hover:border-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/70 focus-visible:outline-offset-2`}
            >
              <img src={job.logo} alt={`${job.company} logo`} loading="lazy" className={job.imgClass} />
            </a>
          </div>
        ))}
      </div>

      <div className="mt-20 border-t border-white/10">
        {earlierExperience.map((e) => (
          <div
            key={`${e.year}-${e.title}`}
            className="grid grid-cols-[72px_1fr] md:grid-cols-[120px_1fr_auto] gap-x-6 py-5 border-b border-white/10 items-baseline"
          >
            <span className="text-sm text-white/60">{e.year}</span>
            <span className="text-base md:text-lg font-semibold text-white">{e.title}</span>
            <span className="text-sm text-white/60 col-start-2 md:col-start-auto">{e.org}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceSection;
