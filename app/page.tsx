import Collections from "@/components/landing-page/collection";
import Hero from "@/components/landing-page/hero";
import Header from "@/components/layout/header";
import NewArrivals from "@/components/landing-page/new-arrivals";
import StoryTelling from "@/components/landing-page/story-telling";
import Footer from "@/components/layout/footer";
import Subscription from "@/components/landing-page/subscription";

export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
      <Collections />
      <StoryTelling />
      <NewArrivals />
      <Subscription />
      <Footer />
    </div>
  );
}
