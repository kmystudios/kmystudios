import { FaArrowRight } from "react-icons/fa";

function ServiceCard({ icon: Icon, title, description }) {
  return (
    <div className="group rounded-3xl border border-zinc-800 bg-zinc-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-yellow-400 hover:shadow-2xl hover:shadow-yellow-500/10">

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-400 text-3xl text-black">

        <Icon/>

      </div>

      <h3 className="mt-8 text-2xl font-bold">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-zinc-400">
        {description}
      </p>

      <button className="mt-8 flex items-center gap-2 font-semibold text-yellow-400 transition-all group-hover:gap-4">

        Learn More

        <FaArrowRight />

      </button>

    </div>
  );
}

export default ServiceCard;