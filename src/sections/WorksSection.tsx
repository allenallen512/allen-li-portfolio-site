import { useEffect, useRef, useState } from "react";
import WorkCard from "../components/WorkCard";
import SectionHeader from "../components/SectionHeader";

const works = [
  {
    id: 1,
    title: "Echelon",
    description: "our writings on the theology behind chaser",
    href: "https://www.getchaser.app/blog",
  },
  {
    id: 2,
    title: "Solar Tracker",
    description: "solar-powered irradiance forecasting on a Raspberry Pi with a custom ML model for trading",
    image: "/images/solarTracker/STlogo.png",
  },
  {
    id: 3,
    title: "wndr haus",
    description: "a marketplace for creatives to rent local spaces for events.",
    image: "/images/haus/wndrhaussubmark.svg",
    invertImage: true,
  },
];

const WorksSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          works.forEach((_, i) => {
            setTimeout(() => setVisibleCount(i + 1), i * 200);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="works" className="text-white">
      <div className="container mx-auto px-4 sm:px-8 py-16 sm:py-20">
        <div ref={sectionRef} className="max-w-6xl mx-auto">
          <SectionHeader title="Works" subtitle="A selection of projects I've been a part of." />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {works.map((work, i) => (
              <div
                key={work.id}
                style={{
                  opacity: visibleCount > i ? 1 : 0,
                  transform: visibleCount > i ? "translateY(0)" : "translateY(16px)",
                  transition: "opacity 0.4s ease, transform 0.4s ease",
                }}
              >
                <WorkCard
                  image={work.image}
                  title={work.title}
                  description={work.description}
                  href={work.href}
                  invertImage={work.invertImage}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorksSection;
