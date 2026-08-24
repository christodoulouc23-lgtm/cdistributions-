import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Coverage from "@/components/Coverage";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="top">
      <Header />
      <Hero />
      <Process />
      <Coverage />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
