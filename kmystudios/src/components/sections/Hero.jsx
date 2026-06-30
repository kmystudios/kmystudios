import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-zinc-950 text-white">

      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-yellow-400/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-yellow-500/10 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-8 pt-40 pb-20 lg:grid-cols-2">

        <HeroContent />

        <HeroVisual />

      </div>

    </section>
  );
}

export default Hero;