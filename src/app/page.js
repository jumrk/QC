import AudienceSection from "./components/AudienceSection";
import ContactSection from "./components/ContactSection";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import LoanInfoSection from "./components/LoanInfoSection";
import StepsSection from "./components/StepsSection";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AudienceSection />
        <LoanInfoSection />
        <StepsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
