import Navbar from "@/components/public/layout/navbar";
import Footer from "@/components/public/layout/footer";
import Hero from "@/components/public/sections/hero";
import About from "@/components/public/sections/about";
import Skills from "@/components/public/sections/skills";
import Projects from "@/components/public/sections/projects";
import WhatIDo from "@/components/public/sections/what-i-do";
import FeaturedCaseStudy from "@/components/public/sections/featured-case-study";
import HowIWork from "@/components/public/sections/how-i-work";
import GithubCollaboration from "@/components/public/sections/github-collaboration";
import CurrentlyExploring from "@/components/public/sections/currently-exploring";
import ProfessionalOpportunities from "@/components/public/sections/professional-opportunities";
import Certificates from "@/components/public/sections/certificates";
import Journey from "@/components/public/sections/journey";
import Contact from "@/components/public/sections/contact";

export default function Home() {
  return (
    <div className="public-site">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <WhatIDo />
        <FeaturedCaseStudy />
        <HowIWork />
        <GithubCollaboration />
        <CurrentlyExploring />
        <Certificates />
        <Journey />
        <ProfessionalOpportunities />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
