import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import ChatButton from "@/components/chat/ChatButton";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      {/* Ambient background orbs */}
      <div className="orb w-[500px] h-[500px] bg-accent/8 top-[-10%] left-[-10%] animate-glow-pulse" />
      <div className="orb w-[400px] h-[400px] bg-accent-warm/6 top-[30%] right-[-15%] animate-glow-pulse" style={{ animationDelay: "2s" }} />
      <div className="orb w-[350px] h-[350px] bg-accent-emerald/6 bottom-[10%] left-[-5%] animate-glow-pulse" style={{ animationDelay: "4s" }} />

      <div className="relative z-10 max-w-content mx-auto px-6 sm:px-8 pt-20 pb-12">
        <div>
          <Hero />
        </div>

        <div className="mt-24">
          <ScrollReveal>
            <Experience />
          </ScrollReveal>
        </div>

        <div className="mt-24">
          <ScrollReveal>
            <div className="-mx-6 sm:-mx-8 px-6 sm:px-8 py-4 bg-surface-raised rounded-3xl">
              <Skills />
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-24">
          <ScrollReveal>
            <Projects />
          </ScrollReveal>
        </div>

        <div className="mt-24">
          <ScrollReveal>
            <Education />
          </ScrollReveal>
        </div>

        <div className="mt-24">
          <ScrollReveal>
            <Footer />
          </ScrollReveal>
        </div>
      </div>

      <ChatButton />
    </main>
  );
}
