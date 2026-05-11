import Hero from "@/components/home/Hero";
import ExperienceStrip from "@/components/home/ExperienceStrip";
import FeaturedMenu from "@/components/home/FeaturedMenu";
import StoryExperience from "@/components/home/StoryExperience";
import AtmosphereGallery from "@/components/home/AtmosphereGallery";
import ReservationCTA from "@/components/home/ReservationCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ExperienceStrip />
      <FeaturedMenu />
      <StoryExperience />
      <AtmosphereGallery />
      <ReservationCTA />
    </>
  );
}
