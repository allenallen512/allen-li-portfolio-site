import { ArrowUpRight, Download, FileText, Github, Instagram, Linkedin } from "lucide-react";
import HeroSection from "../components/HeroSection";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

// preview: optional image shown in the hover card.
// resume-preview.png is page 1 of the PDF; regenerate when the resume changes:
//   qlmanage -t -s 640 -o /tmp public/assets/Allen_Li_Resume.pdf && mv /tmp/Allen_Li_Resume.pdf.png public/assets/resume-preview.png
const links = [
  { href: "https://instagram.com/allenli512", label: "Instagram", detail: "@allenli512", icon: Instagram },
  { href: "https://www.linkedin.com/in/allenli512", label: "LinkedIn", detail: "linkedin.com/in/allenli512", icon: Linkedin },
  { href: "https://github.com/allenallen512", label: "GitHub", detail: "@allenallen512", icon: Github },
  {
    href: "/assets/Allen_Li_Resume.pdf",
    label: "Resume",
    detail: "PDF · click to download",
    icon: FileText,
    preview: "/assets/resume-preview.png",
    download: true,
  },
];

const HomeSection = () => {
  return (
    <section id="home" className="relative">
      <HeroSection />
      {/* Fixed Social Media Icons */}
      <div className="fixed bottom-8 right-8 flex flex-col space-y-4 z-20">
        {links.map(({ href, label, detail, icon: Icon, preview, download }) => (
          <HoverCard key={href} openDelay={150} closeDelay={100}>
            <HoverCardTrigger asChild>
              <a
                href={href}
                download={download}
                target={download ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={download ? "Download resume" : label}
                className="text-white/80 hover:text-white transition-colors duration-300"
              >
                <Icon size={24} />
              </a>
            </HoverCardTrigger>
            <HoverCardContent side="left" sideOffset={16} className="w-56 p-3">
              {/* Inner radius = card radius (24px) − padding (12px) */}
              {preview && <img src={preview} alt="" className="mb-3 w-full rounded-xl" />}
              <p className="font-hanson text-sm font-bold tracking-wide flex items-center gap-1.5">
                {label}
                {download ? (
                  <Download size={14} className="text-white/60" aria-hidden="true" />
                ) : (
                  <ArrowUpRight size={14} className="text-white/60" aria-hidden="true" />
                )}
              </p>
              <p className="mt-1 text-xs text-white/60">{detail}</p>
            </HoverCardContent>
          </HoverCard>
        ))}
      </div>
    </section>
  );
};

export default HomeSection;
