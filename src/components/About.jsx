export default function About() {
  return (
    <section id="about" className="relative z-10 scroll-mt-24 px-6 py-16 md:px-10 lg:px-[120px]">
      <div
        className="grid grid-cols-1 gap-10 rounded-2xl p-8 md:grid-cols-2 md:p-16"
        style={{
          backgroundImage:
            "linear-gradient(107deg, rgba(255,255,255,0.2) 3%, rgba(247,243,243,0.2) 98%)",
        }}
      >
        <div className="hidden md:block" aria-hidden="true" />

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <p className="text-xl font-bold tracking-[1px] text-[#f5f5f5]">ABOUT ME</p>
            <p className="text-3xl leading-tight tracking-[1px] text-white sm:text-[40px] sm:leading-[48px]">
              Designing at the intersection of{" "}
              <span className="font-bold text-[#00a1ff]">craft</span> and strategy.
            </p>
          </div>

          <div className="flex flex-col gap-4 text-xl leading-7 tracking-[1px] text-white">
            <p>
              I'm a Product Design leader who sits at the intersection of strategy,
              creativity, and execution, turning big ideas into user-centered
              solutions that actually move the needle.
            </p>
            <p>
              I've built and scaled high-performing design teams, and my leadership
              style is simple: lead with empathy, collaborate hard, and stay locked
              on outcomes. Good design isn't just beautiful, it solves real problems
              and drives real results.
            </p>
            <p>
              When I'm not building design orgs, I'm exploring the outdoors,
              shooting photos, cheering on Chelsea FC and the NY Jets, building
              LEGO, geeking out on Star Wars and LOTR, or experimenting in the
              kitchen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
