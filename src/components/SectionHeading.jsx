export default function SectionHeading({ eyebrow, title, subhead, id }) {
  return (
    <div id={id} className="flex max-w-[341px] flex-col gap-2 scroll-mt-24 sm:max-w-none">
      <p className="text-xl font-bold tracking-[1px] text-[#f5f5f5]">{eyebrow}</p>
      <p className="text-4xl tracking-[2px] text-white sm:text-5xl">{title}</p>
      <p className="text-xl tracking-[1px] text-white">{subhead}</p>
    </div>
  );
}
