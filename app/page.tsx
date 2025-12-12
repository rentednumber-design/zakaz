"use client";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import LoadingSpinner from "./components/ui/LoadingSpinner";
import Footer from "./components/Footer";
import VirtualAssistant from "./components/VirtualAssistant";
import NewsCards from "./components/NewsCards";
import ProjectPurpose from "./components/ProjectPurpose";
import RegionalData from "./components/RegionalData";
import AIAssistantSection from "./components/AIAssistantSection";
import FutureDirections from "./components/FutureDirections";
import AboutAuthor from "./components/AboutAuthor";
// Dynamically import heavy components
const Statistics = dynamic(() => import("./components/Statistics"), {
  ssr: false,
  loading: () => <LoadingSpinner />
});

const InteractiveCard = dynamic(() => import("./components/InteractiveCard"), {
  ssr: false,
  loading: () => <LoadingSpinner />
});

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50">
        <Navbar />
      </header>

      <main className="grow">
        {/* Hero Section */}
        <Suspense fallback={<LoadingSpinner />}>
          <Hero />
        </Suspense>
        <Suspense fallback={<LoadingSpinner />}>
          <AboutAuthor />
        </Suspense>

        {/* Main content with unified Hero.tsx color scheme */}
        <div className="relative z-20 bg-[#062038]">
          {/* Unified background overlay to match Hero */}
          <div className="absolute inset-0 bg-[#041526] opacity-40 z-0" />

          {/* Content wrapper to sit above overlay */}
          <div className="relative z-10">
            {/* News Cards Section */}
            <Suspense fallback={<LoadingSpinner />}>
              <NewsCards />
            </Suspense>

            {/* Project Purpose Section */}
            <Suspense fallback={<LoadingSpinner />}>
              <ProjectPurpose />
            </Suspense>

            {/* Regional Data Section */}
            <Suspense fallback={<LoadingSpinner />}>
              <RegionalData />
            </Suspense>

            {/* AI Assistant Section */}
            <Suspense fallback={<LoadingSpinner />}>
              <AIAssistantSection />
            </Suspense>

            {/* Future Directions Section */}
            <Suspense fallback={<LoadingSpinner />}>
              <FutureDirections />
            </Suspense>
          </div>
        </div>
      </main>

      <Footer />

      {/* Virtual Assistant */}
      <VirtualAssistant />
    </div>
  );
}
