"use client";

import BrowseCategory from "./BrowseCategory";
import ClipStock from "./ClipStock";
import Hero from "./Hero";
import Packages from "./Packages";
import StockImages from "./StockImages";
import VideoClip from "./VideoClip";
import SignupSection from "./SignupSection";
export default function Home() {
  return (
    <main>
     <Hero/>
     <StockImages/>
     <BrowseCategory/>
     <Packages/>
     <ClipStock/>
     <VideoClip/>
     <SignupSection/>
    </main>
  )
}
