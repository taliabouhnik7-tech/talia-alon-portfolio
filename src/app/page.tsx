import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WorkGrid from "@/components/WorkGrid";
import Path from "@/components/Path";
import AmbientBrain from "@/components/AmbientBrain";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <>
      <AmbientBrain />
      <Nav />
      <main id="main" className="relative z-10 flex-1">
        <Hero />
        <WorkGrid />
        <Path />
      </main>
      <ContactFooter />
    </>
  );
}
