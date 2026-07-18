import Hero from "./components/Hero";
import Header from "./components/Header";
import InspectionStrip from "./components/InspectionStrip";
import SectionTeasers from "./components/SectionTeasers";
import LatestPosts from "./components/LatestPosts";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <main className="font-body">
      <Header />
      <Hero />
      <InspectionStrip />
      <SectionTeasers />
      <LatestPosts />
      <Footer/>
    </main>
  );
}