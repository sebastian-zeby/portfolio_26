export default function SectionTitle({
  start,
  end,
}: {
  start: string;
  end: string;
}) {
  return (
    <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-0">
      <p className="text-h2 w-full whitespace-nowrap text-left font-sans font-light text-white lg:w-auto">
        {start}
      </p>
      <div className="h-1.5 w-[120px] shrink-0 self-center rounded-full bg-[linear-gradient(257deg,_#b48dff_0%,_rgba(180,141,255,0)_100%)] lg:h-4 lg:w-[320px]" />
      <p className="text-h2-alt w-full whitespace-nowrap text-right font-serif font-light italic text-white lg:w-auto">
        {end}
      </p>
    </div>
  );
}
