"use client";

import React from "react";
import { router } from "next/client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Works from "@/components/Works";
import Tech from "@/components/Tech";
import StarsCanvas from "@/components/canvas/Stars";

export default function Home() {
  return (
    <div className="relative z-0 bg-[#CAF0F8]">
      <div>
        <Navbar />
        <Hero />
      </div>
      <About />
      <Experience />
      <Tech />
      <Works />
      <div className="relative z-0">
        <Contact />
        <StarsCanvas />
      </div>
    </div>
  );
}
