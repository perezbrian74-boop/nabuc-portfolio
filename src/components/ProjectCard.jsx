export default function ProjectCard({ image, eyebrow, title, aspect = "1200/560", className = "" }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-[#7d7983]/60 shadow-[0_1px_1px_rgba(0,0,0,0.3),0_1px_1.5px_rgba(0,0,0,0.15)] ${className}`}
    >
      <div
        className="flex w-full items-center justify-center p-6 sm:p-10"
        style={{
          aspectRatio: aspect,
          backgroundImage: "linear-gradient(134deg, #28546e 4%, #447696 94%)",
        }}
      >
        <img src={image} alt={title} className="h-full max-h-full w-auto object-contain" />
      </div>
      <div className="bg-white px-6 py-6 sm:px-8">
        <p className="text-xl font-bold tracking-[1px] text-[#595d62]">{eyebrow}</p>
        <p className="mt-2 text-2xl tracking-[1px] text-black sm:text-[32px] sm:leading-[40px]">{title}</p>
      </div>
    </div>
  );
}
