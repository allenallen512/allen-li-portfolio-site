import { ArrowUpRight } from "lucide-react";

interface WorkCardProps {
  image?: string;
  title: string;
  description: string;
  href?: string;
  invertImage?: boolean; // for dark logos (e.g. the wndr haus mark) on the dark tile
}

// Compact card: small logo tile + title + one-line description.
// Only cards with an href are links (and get the hover glow).
const WorkCard = ({ image, title, description, href, invertImage }: WorkCardProps) => {
  const body = (
    <>
      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center overflow-hidden">
        {image ? (
          <img src={image} alt="" className={`w-10 h-10 object-contain ${invertImage ? "invert" : ""}`} />
        ) : (
          <span aria-hidden="true" className="font-hanson text-xl text-white">
            {title[0]}
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-hanson text-base font-bold text-white tracking-wide leading-tight flex items-center gap-1.5">
          {title}
          {href && <ArrowUpRight size={16} className="text-white/60" aria-hidden="true" />}
        </h3>
        <p className="mt-1 text-sm leading-snug text-white/65">{description}</p>
      </div>
    </>
  );

  const base = "glass flex items-center gap-4 p-4 w-full h-full";

  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} transition-[box-shadow,border-color] duration-300 hover:border-white/40 hover:shadow-[0_0_28px_rgba(255,255,255,0.22)] focus-visible:outline-none focus-visible:border-white/40 focus-visible:shadow-[0_0_28px_rgba(255,255,255,0.22)]`}
    >
      {body}
    </a>
  ) : (
    <div className={base}>{body}</div>
  );
};

export default WorkCard;
