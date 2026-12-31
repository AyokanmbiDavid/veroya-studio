
import Hero from "../components/home/Hero";
import FeaturedProducts from "../components/home/FeaturedProducts";
import WhyVeyora from "../components/home/WhyVeyora";
import FeaturedProjects from "../components/home/FeaturedProjects";
import Testimonials from "../components/home/Testimonials";
import HomeCTA from "../components/home/HomeCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <WhyVeyora />
      <FeaturedProjects />
      <Testimonials />
      <HomeCTA />
    </>
  );
}
