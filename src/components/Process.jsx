import SectionHeading from "./SectionHeading";

const STEPS = [
  {
    number: "01",
    title: "Discover",
    body: "User research, stakeholder interviews, competitive analysis, and defining the problem space.",
  },
  {
    number: "02",
    title: "Define",
    body: "Synthesize findings into personas, journey maps, and a clear design brief with success metrics.",
  },
  {
    number: "03",
    title: "Design",
    body: "From sketches to high-fidelity prototypes. Rapid iteration with user feedback at each stage.",
  },
  {
    number: "04",
    title: "Deliver",
    body: "Production-ready specs, handoff documentation, design tokens, and launch support.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative z-10 flex scroll-mt-24 flex-col gap-8 px-6 py-16 md:px-10 lg:px-[120px]"
    >
      <SectionHeading
        eyebrow="HOW I WORK"
        title="Process"
        subhead="A clear, repeatable process that adapts to your team's needs and pace"
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step) => (
          <div
            key={step.number}
            className="flex flex-col justify-between gap-8 rounded-2xl border border-[#595d62] bg-black p-6"
          >
            <p className="text-5xl font-bold tracking-[2px] text-white">{step.number}</p>
            <div className="flex flex-col gap-2">
              <p className="text-3xl font-bold tracking-[1px] text-white">{step.title}</p>
              <p className="text-base text-white">{step.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
