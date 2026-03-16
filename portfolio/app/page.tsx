"use client";

import React from "react";
import { router } from "next/client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Feedbacks from "@/components/Feedbacks";
import Works from "@/components/Works";
import Tech from "@/components/Tech";
import StarsCanvas from "@/components/canvas/Stars";

export default function Home() {
  return (
    <div className="relative z-0 bg-black">
      <div className="bg-[url('/assets/herobg.png')] bg-cover bg-no-repeat bg-center">
        <Navbar />
        <Hero />
      </div>
      <About />
      <Experience />
      <Tech />
      <Works />
      <Feedbacks />
      <div className="relative z-0">
        <Contact />
        <StarsCanvas />
      </div>
    </div>
  );
}
