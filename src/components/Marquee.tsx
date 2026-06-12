export default function Marquee() {
  const text = "FYN CLOTHES \u2014 FOR YOUR NEEDS \u2014 ";
  const repeatedText = text.repeat(8);

  return (
    <section className="relative py-6 bg-black border-y border-white/5 overflow-hidden">
      {/* Row 1 - left to right */}
      <div className="flex whitespace-nowrap animate-marquee">
        <span className="font-heading text-3xl md:text-4xl tracking-[0.2em] text-white/10 mx-4">
          {repeatedText}
        </span>
        <span className="font-heading text-3xl md:text-4xl tracking-[0.2em] text-white/10 mx-4" aria-hidden>
          {repeatedText}
        </span>
      </div>

      {/* Row 2 - right to left */}
      <div className="flex whitespace-nowrap animate-marquee-reverse mt-2">
        <span className="font-heading text-2xl md:text-3xl tracking-[0.3em] text-white/5 mx-4">
          {repeatedText}
        </span>
        <span className="font-heading text-2xl md:text-3xl tracking-[0.3em] text-white/5 mx-4" aria-hidden>
          {repeatedText}
        </span>
      </div>
    </section>
  );
}
