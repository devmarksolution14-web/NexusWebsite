import About from "@/components/About";
import Contact from "@/components/Contact";
import Expertise from "@/components/Expertise";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Leadership from "@/components/Leadership";
import StayInTouch from "@/components/StayInTouch";
import Vision from "@/components/Vision";
import FooterCta from "@/components/FooterCta";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* The hero is pinned while the About panel slides up over it. */}
        <div className="relative">
          <Hero />
          <About />
        </div>
        <Vision />
        <Leadership />
        <Expertise />
        <Faq />
        <Contact />
        <StayInTouch />
        <FooterCta />
      </main>
      <Footer />
    </>
  );
}
