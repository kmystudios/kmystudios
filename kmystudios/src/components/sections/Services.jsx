import ServiceCard from "../common/ServiceCard";
import { services } from "../../data/services";

function Services() {
  return (
    <section
      id="services"
      className="bg-zinc-950 px-8 py-28 text-white"
    >
      <div className="mx-auto max-w-7xl">

        <div className="text-center">

          <p className="text-yellow-400 font-semibold">
            OUR SERVICES
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Digital Solutions That
            <br />
            Help You Grow
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-zinc-400">
            We build practical digital solutions for businesses,
            organizations and individuals using modern technology.
          </p>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => (

            <ServiceCard

              key={service.title}

              icon={service.icon}

              title={service.title}

              description={service.description}

            />

          ))}

        </div>
      </div>
    </section>
  );
}

export default Services;