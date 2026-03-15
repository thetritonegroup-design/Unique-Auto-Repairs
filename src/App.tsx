/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from "./components/Hero";
import { ServicesGrid } from "./components/ServicesGrid";
import { DetailedServices } from "./components/DetailedServices";
import { Testimonials } from "./components/Testimonials";
import { FooterCTA } from "./components/FooterCTA";
import { Navbar } from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 selection:bg-rose-500/30">
      <Navbar />
      <main>
        <Hero />
        <section id="services"><ServicesGrid /></section>
        <section id="about"><DetailedServices /></section>
        <section id="testimonials"><Testimonials /></section>
        <section id="contact"><FooterCTA /></section>
      </main>
    </div>
  );
}
