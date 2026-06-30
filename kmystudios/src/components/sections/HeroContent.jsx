function HeroContent() {
  return (
    <div>

      {/* Badge */}
      <div className="inline-flex items-center rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-400">
        ✨ Digital Solution Studio
      </div>

      {/* Heading */}
      <h1 className="mt-8 text-5xl font-bold leading-tight md:text-6xl lg:text-7xl">

        Turning Ideas

        <br />

        Into Practical

        <br />

        <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">

          Digital Solutions.

        </span>

      </h1>

      {/* Description */}
      <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">

        Helping businesses, organizations and individuals build practical
        websites, systems and digital products that solve real problems.

      </p>

      {/* Buttons */}
      <div className="mt-10 flex gap-4">

        <button className="rounded-xl bg-yellow-400 px-6 py-3 font-semibold text-black shadow-lg shadow-yellow-500/20 transition duration-300 hover:-translate-y-1 hover:bg-yellow-300 hover:shadow-xl active:scale-95">

          Start Project

        </button>

        <button className="rounded-xl border border-zinc-700 px-6 py-3 transition duration-300 hover:border-yellow-400 hover:text-yellow-400">

          View Portfolio

        </button>

      </div>

      {/* Trust */}
      <div className="mt-8 flex flex-wrap gap-6 text-sm text-zinc-400">

        <div className="flex items-center gap-2">
          <span className="text-yellow-400">✓</span>
          Affordable
        </div>

        <div className="flex items-center gap-2">
          <span className="text-yellow-400">✓</span>
          Friendly
        </div>

        <div className="flex items-center gap-2">
          <span className="text-yellow-400">✓</span>
          Practical
        </div>

      </div>

    </div>
  );
}

export default HeroContent;