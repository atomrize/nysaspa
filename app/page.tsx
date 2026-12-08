import Preloader from "./components/Preloader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import Rituals from "./components/Rituals";
import Space from "./components/Space";
import Journey from "./components/Journey";
import Offer from "./components/Offer";
import Visit from "./components/Visit";
import Footer from "./components/Footer";
import Cursor from "./components/Cursor";
import Petals from "./components/Petals";
import WhatsAppFab from "./components/WhatsAppFab";
import RevealObserver from "./components/Reveal";

export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Philosophy />
        <Rituals />
        <Space />
        <Journey />
        <Offer />
        <Visit />
      </main>
      <Footer />
      <Petals count={22} calmRatio={0.3} className="pointer-events-none fixed inset-0 z-30 h-full w-full" />
      <WhatsAppFab />
      <Cursor />
      <RevealObserver />
    </>
  );
}
