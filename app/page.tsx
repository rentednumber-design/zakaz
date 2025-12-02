"use client";

import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import InteractiveCard from "./components/InteractiveCard";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <InteractiveCard />
    </>
  );
}