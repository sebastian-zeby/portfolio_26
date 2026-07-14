import About from "./components/About";
import Hero from "./components/Hero";
import Services from "./components/Services";

export default function Home() {
  return (
    <div className="flex w-full flex-1 flex-col gap-2 bg-white p-gutter-sm md:p-gutter-dt">
      <Hero />
      <About />
      <Services />
    </div>
  );
}
