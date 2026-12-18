import Navbar from "@/components/Navbar";
import Home from "@/components/Home";
import CareerDashboard from "@/components/CareerDashboard";
import ChallengeSection from "@/components/ChallengeSection";
import SolutionSection from "@/components/SolutionSection";
import JourneySection from "@/components/JourneySection";
import ExploreClusters from "@/components/ExploreClusters";
import ProgramsSection from "@/components/ProgramsSection";
import MentorshipSection from "@/components/MentorshipSection";
import StoriesSection from "@/components/StoriesSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />
      <main>
        <Home />
        <CareerDashboard />
        <ChallengeSection />
        <SolutionSection />
        <JourneySection />
        <ExploreClusters />
        <ProgramsSection />
        <MentorshipSection />
        <StoriesSection />
        <FaqSection />
        <ContactSection />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}