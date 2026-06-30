import heroLogo from "../../assets/logo/hero/hero_logo.png";

function HeroVisual() {
  return (
    <div className="relative flex justify-center">

      {/* Laptop */}
      <div className="w-[500px] overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 shadow-2xl">

        {/* Browser Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-3">

          <div className="flex gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500"></div>
            <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
            <div className="h-3 w-3 rounded-full bg-green-500"></div>
          </div>

          <span className="text-xs text-zinc-500">
            kmystudios.com
          </span>

        </div>

        {/* Preview */}
        <div className="p-8">

          <img
            src={heroLogo}
            alt="Kmy Studios"
            className="mb-6 w-16"
          />

          <h3 className="text-2xl font-bold">
            Kmy Studios
          </h3>

          <p className="mt-2 text-zinc-400">
            Digital Solution Studio
          </p>

          <div className="mt-8 space-y-3">

            <div className="h-3 rounded bg-zinc-800"></div>

            <div className="h-3 w-2/3 rounded bg-zinc-800"></div>

            <div className="h-3 w-1/2 rounded bg-zinc-800"></div>

          </div>

          <button className="mt-8 rounded-xl bg-yellow-400 px-5 py-3 font-semibold text-black">

            Start Project

          </button>

        </div>

      </div>

      {/* Phone */}
      <div className="absolute -bottom-8 -right-8 w-48 rounded-[30px] border border-zinc-800 bg-zinc-900 p-4 shadow-2xl">

        <div className="mb-4 flex justify-center">
          <div className="h-1.5 w-16 rounded-full bg-zinc-700"></div>
        </div>

        <img
          src={heroLogo}
          alt="Logo"
          className="mx-auto w-10"
        />

        <h4 className="mt-4 text-center text-sm font-semibold">
          Mobile App
        </h4>

        <div className="mt-6 space-y-2">

          <div className="h-2 rounded bg-zinc-800"></div>

          <div className="h-2 rounded bg-zinc-800"></div>

          <div className="h-2 w-2/3 rounded bg-zinc-800"></div>

        </div>

        <button className="mt-6 w-full rounded-lg bg-yellow-400 py-2 text-sm font-semibold text-black">

          Open

        </button>

      </div>

    </div>
  );
}

export default HeroVisual;