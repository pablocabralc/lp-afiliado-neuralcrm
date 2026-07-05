import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Substitui } from "./components/Substitui";
import { Pricing } from "./components/Pricing";
import { Comparativo } from "./components/Comparativo";
import { Segmentos } from "./components/Segmentos";
import { ComoAtivar } from "./components/ComoAtivar";
import { Depoimentos } from "./components/Depoimentos";
import { Faq } from "./components/Faq";
import { CtaFinal } from "./components/CtaFinal";
import { Footer } from "./components/Footer";
import { StickyAffiliateBar } from "./components/StickyAffiliateBar";

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 pb-16">
      <Header />
      <main>
        <Hero />
        <Features />
        <Substitui />
        <Pricing />
        <Comparativo />
        <Segmentos />
        <ComoAtivar />
        <Depoimentos />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
      <StickyAffiliateBar />
    </div>
  );
}

export default App;
