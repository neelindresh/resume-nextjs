import HeroSection from "@/components/hero";
import TimeLine from "@/components/timeline";
import Skills from "@/components/skills";
import ContactMe from "@/components/contact_me";
import AboutMe from "@/components/aboutme";
import ShowCase from "@/components/showcase";
export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutMe />
      <TimeLine />
      <Skills />
      <ShowCase />
      <ContactMe />
    </div>
  );
}
