import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedIn from "@/components/FeaturedIn";
import TrustBar from "@/components/TrustBar";
import Stats from "@/components/Stats";
import SystemStatus from "@/components/SystemStatus";
import HowItWorks from "@/components/HowItWorks";
import SpeedComparison from "@/components/SpeedComparison";
import Features from "@/components/Features";
import Integrations from "@/components/Integrations";
import Security from "@/components/Security";
import CliTool from "@/components/CliTool";
import ApiDocs from "@/components/ApiDocs";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import ComparisonTable from "@/components/ComparisonTable";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import LeadForm from "@/components/LeadForm";
import TechStack from "@/components/TechStack";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen selection:bg-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <FeaturedIn />
        <TrustBar />
        <Stats />
        <SystemStatus />
        <HowItWorks />
        <SpeedComparison />
        <Features />
        <Integrations />
        <Security />
        <CliTool />
        <ApiDocs />
        <Testimonials />
        <Pricing />
        <ComparisonTable />
        <FAQ />
        <FinalCTA />
        <LeadForm />
        <TechStack />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
