import React from "react";
import Hero from "./Hero";
import Stats from "./Stats";
import ProductShowcase from "./ProductShowcase";

export default function Home() {
  return (
    <div className="bg-[#f6f5f1] min-h-screen">
      <Hero />
      <Stats />
      <ProductShowcase />
    </div>
  );
}
