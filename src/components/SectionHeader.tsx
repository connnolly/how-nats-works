interface SectionHeaderProps {
  number: string;
  title: string;
  id?: string;
}

export function SectionHeader({ number, title, id }: SectionHeaderProps) {
  return (
    <header id={id} className="scroll-mt-8">
      <span className="text-lg tracking-widest text-[#4ade80]/40 block mb-1">{number}</span>
      <h2 className="text-white text-2xl md:text-3xl font-semibold">
        {title}
      </h2>
    </header>
  );
}
