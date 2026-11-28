import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Services from "./components/Services";
import SmoothScrollLinks from "./components/SmoothScrollLinks";
import StickyHeader from "./components/StickyHeader";
import Testimonials from "./components/Testimonials";
// Work section is hidden for now — re-enable by restoring this import, the
// <Work /> line below and the "Work" entries in Header/StickyHeader nav.
// import Work from "./components/Work";

export default function Home() {
  return (
    <div className="flex w-full flex-1 flex-col gap-2 bg-white p-gutter-sm md:p-gutter-dt">
      <SmoothScrollLinks />
      <StickyHeader />
      <Hero />
      <About />
      <Services />
      {/* <Work /> */}
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
