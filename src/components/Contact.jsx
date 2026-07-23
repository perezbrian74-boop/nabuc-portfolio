export default function Contact() {
  return (
    <footer
      id="contact"
      className="relative z-10 flex scroll-mt-24 flex-col items-start gap-4 px-6 py-16 md:px-10 lg:px-[120px]"
    >
      <p className="text-xl font-bold tracking-[1px] text-[#f5f5f5]">CONTACT</p>
      <p className="max-w-xl text-3xl tracking-[1px] text-white sm:text-4xl">
        Let's build something that moves people.
      </p>
      <a
        href="mailto:hello@nabucdesign.com"
        className="w-fit rounded-lg bg-[#00a1ff] px-6 py-4 text-base font-bold text-white transition-opacity hover:opacity-90"
      >
        Get In Touch
      </a>
    </footer>
  );
}
