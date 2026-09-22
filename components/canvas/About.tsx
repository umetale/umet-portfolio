export default function About() {
  return (
    <div className="border-t border-ink/10 px-8 py-16 sm:px-14 md:px-20">
      <div className="grid gap-8 md:grid-cols-[160px_1fr] md:gap-14">
        <span className="font-mono text-[12px] text-inkSoft">01 — About</span>

        <div className="max-w-2xl">
          <p data-layer-id="about.lead" className="text-[17px] leading-relaxed text-ink sm:text-[19px]">
            I specialize in design — UI, UX, and product — and the research
            that grounds it. Outside client work I&apos;m an AI alignment and ML
            safety enthusiast, reading and building in that space whenever
            I can.
          </p>
          <p data-layer-id="about.bio" className="mt-5 text-[15px] leading-relaxed text-inkSoft">
            I hold a B.E. in Computer Engineering from National College of
            Engineering, Tribhuvan University (2021), and I&apos;m a licensed
            engineer with the Nepal Engineering Council. Alongside my design
            role at Sireto, I run a small studio that pairs design with
            full-stack development, and I teach UI/UX part-time at Broadway
            Infosys.
          </p>
          <p data-layer-id="about.location" className="mt-5 w-fit text-[15px] leading-relaxed text-inkSoft">
            Based in Kathmandu — straight outta GMT+5:45.
          </p>
        </div>
      </div>
    </div>
  );
}
