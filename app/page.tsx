"use client";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import LoadingSpinner from "./components/ui/LoadingSpinner";
import Footer from "./components/Footer";
import VirtualAssistant from "./components/VirtualAssistant";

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

        {/* Background only between Hero and About */}
        <div
          className="relative"
          style={{

            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat"
          }}
        >
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
          <div className="relative z-10">
            <Suspense fallback={<LoadingSpinner />}>
              <About />
            </Suspense>
          </div>
        </div>

        {/* Rest of content with solid background */}
        <div className="relative z-20 bg-[#0a1628]">
          <Suspense fallback={<LoadingSpinner />}>
            <Statistics />
            <InteractiveCard />
          </Suspense>
        </div>
      </main>

      <Footer />

      {/* Virtual Assistant */}
      <VirtualAssistant />
    </div>
  );
}
