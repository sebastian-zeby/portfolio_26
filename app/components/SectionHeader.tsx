export default function SectionHeader({
  index,
  label,
}: {
  index: string;
  label: string;
}) {
  return (
    <div className="flex w-full flex-col items-start gap-2">
      <div className="flex w-full items-start rounded-[3px] opacity-20">
        <div className="h-4 w-px shrink-0 rounded-b-[5px] bg-white lg:h-6" />
        <div className="h-px min-w-px flex-1 bg-white" />
        <div className="h-4 w-px shrink-0 rounded-b-[5px] bg-white lg:h-6" />
      </div>
      <div className="flex w-full items-center justify-between whitespace-nowrap lg:items-end">
        <span className="font-mono text-xs tracking-mono text-primary lg:text-base">
          / {index}
        </span>
        <span className="font-sans text-[15px] tracking-body text-white lg:text-lg">
          {label}
        </span>
      </div>
    </div>
  );
}
