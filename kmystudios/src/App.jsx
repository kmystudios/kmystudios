import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import FeaturedWork from "./components/sections/FeaturedWork";

function App() {
  return (
    <>
    <Navbar />

    <main>

        <Hero />

        <Services />

        <FeaturedWork/>

    </main>

</>
  );
}

export default App;