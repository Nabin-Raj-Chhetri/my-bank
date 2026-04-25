import ContactSection from "../components/sections/ContactSection";
import CoursesPreview from "../components/sections/CoursesPreview";
import Features from "../components/sections/Features";
import Hero from "../components/sections/Hero";

export default function Dashboard() {
  return (
    <div>
      <Hero />
      <Features />
      <CoursesPreview />
      <ContactSection />
    </div>
  );
}
