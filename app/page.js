"use client";

import PageLoader from "./components/PageLoader";
import CustomCursor from "./components/CustomCursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Categories from "./components/Categories";
import BrandStory from "./components/BrandStory";
import NewArrivals from "./components/NewArrivals";
import BestSellers from "./components/BestSellers";
import Campaign from "./components/Campaign";
import Gallery from "./components/Gallery";
import WhyChooseUs from "./components/WhyChooseUs";
import Reviews from "./components/Reviews";
import Instagram from "./components/Instagram";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <PageLoader />
      <CustomCursor />
      <Nav />
      <main id="top">
        <Hero />
        <Marquee />
        <Categories />
        <BrandStory />
        <NewArrivals />
        <BestSellers />
        <Campaign />
        <Gallery />
        <WhyChooseUs />
        <Reviews />
        <Instagram />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
