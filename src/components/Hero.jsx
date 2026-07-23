import phone1 from "../assets/phone-1.png";
import phone2 from "../assets/phone-2.png";
import bread from "../assets/bread.png";
import taskrabbit1 from "../assets/taskrabbit-1.png";
import taskrabbit2 from "../assets/taskrabbit-2.png";
import group1921 from "../assets/group-1921.png";

const OUTER = "absolute flex items-center justify-center w-[29.8%] h-[48.83%]";
const INNER_ROTATED = "h-[45.14%] w-[14.38%] rotate-[40.58deg]";

const DEVICES = [
  { src: phone1, left: "80.63%", top: "51.61%" },
  { src: phone2, left: "58.19%", top: "53.06%" },
  { src: bread, left: "56.27%", top: "17.27%" },
  { src: taskrabbit1, left: "78.42%", top: "16.35%" },
  { src: taskrabbit2, left: "76.49%", top: "-19.44%" },
];

export default function Hero() {
  return (
    <section id="projects-hero" className="relative overflow-hidden px-6 pb-24 pt-16 md:px-10 lg:px-[120px] lg:pb-32 lg:pt-24">
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        aria-hidden="true"
      >
        <div className="relative h-full w-full">
          {DEVICES.map((d, i) => (
            <div key={i} className={OUTER} style={{ left: d.left, top: d.top }}>
              <img src={d.src} alt="" className={`${INNER_ROTATED} object-contain drop-shadow-2xl`} />
            </div>
          ))}
          <div
            className={OUTER}
            style={{ left: "36.22%", top: "53.98%", width: "29.49%", height: "48.32%" }}
          >
            <img
              src={group1921}
              alt=""
              className="h-[44.72%] w-[14.19%] rotate-[40.58deg] object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 flex max-w-[543px] flex-col gap-6">
        <h1 className="text-5xl font-bold leading-[1.05] tracking-[1px] text-white sm:text-6xl lg:text-[72px] lg:leading-[76px] lg:tracking-[2px]">
          Design that
          <br />
          <span className="text-[#00a1ff]">moves</span> people.
        </h1>
        <p className="text-xl leading-relaxed tracking-[1px] text-white lg:text-[32px] lg:leading-[40px]">
          Experience design leader with a focus on clarity, craft, and outcomes
        </p>
        <a
          href="#projects"
          className="w-fit rounded-lg bg-[#00a1ff] px-6 py-4 text-base font-bold text-white transition-opacity hover:opacity-90"
        >
          See My Work
        </a>
      </div>
    </section>
  );
}
