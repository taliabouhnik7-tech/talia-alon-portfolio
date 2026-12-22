import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WorkGrid from "@/components/WorkGrid";
import Layers from "@/components/Layers";
import Background from "@/components/Background";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1">
        <Hero />
        <Layers />
        <WorkGrid />
        <Background />
      </main>
      <ContactFooter />
    </>
  );
}
