// Shared header for About / Experience / Works so they stay identical.
const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="text-center mb-12">
    <h2 className="font-hanson text-3xl md:text-4xl font-bold text-white">{title}</h2>
    {subtitle && <p className="text-white/50 text-sm mt-2">{subtitle}</p>}
  </div>
);

export default SectionHeader;
