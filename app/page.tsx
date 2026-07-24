import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Receipts from "@/components/Receipts";
import AlsoShipped from "@/components/AlsoShipped";
import Story from "@/components/Story";
import FullLoop from "@/components/FullLoop";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatButton from "@/components/chat/ChatButton";
import SectionView from "@/components/SectionView";

export default function Home() {
  return (
    <main id="top" className="relative min-h-screen">
      <Nav />

      {/* Wide masthead: topbar + hero breathe horizontally */}
      <div className="relative z-10 max-w-[1040px] mx-auto px-5 sm:px-6">
        {/* Static topbar */}
        <header className="flex items-center justify-between pt-7 text-[13px]">
          <span className="mono text-foreground-muted">iamkent.com</span>
          <a
            href="#contact"
            className="mono text-foreground border-b border-border hover:border-foreground transition-colors"
          >
            Get in touch
          </a>
        </header>

        <SectionView id="hero">
          <Hero />
        </SectionView>
      </div>

      {/* Narrow body: focused reading column */}
      <div className="relative z-10 max-w-content mx-auto px-5 sm:px-6">
        <SectionView id="proof" className="mt-16 sm:mt-24">
          <Receipts />
          <div className="mt-2">
            <AlsoShipped />
          </div>
        </SectionView>

        <SectionView id="story" className="mt-16 sm:mt-20">
          <Story />
        </SectionView>

        <SectionView id="how" className="mt-16 sm:mt-20">
          <FullLoop />
        </SectionView>

        <SectionView id="contact" className="mt-16 sm:mt-20">
          <Contact />
        </SectionView>

        <Footer />
      </div>

      <ChatButton />
    </main>
  );
}
