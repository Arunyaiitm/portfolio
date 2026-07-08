export default function SectionHead({
  fig,
  title,
}: {
  fig: string;
  title: string;
}) {
  return (
    <h2 className="mb-1 mt-2 font-display text-[clamp(23px,3.3vw,32px)] font-semibold">
      <span className="mb-1 block font-mono text-[12px] font-medium tracking-[0.1em] text-redline">
        {fig}
      </span>
      {title}
    </h2>
  );
}
