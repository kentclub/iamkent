import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import ChatButton from "@/components/chat/ChatButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-content mx-auto px-6 py-16 space-y-16">
        <div className="section-animate">
          <Hero />
        </div>
        <hr className="border-border" />
        <div className="section-animate">
          <Experience />
        </div>
        <hr className="border-border" />
        <div className="section-animate">
          <Skills />
        </div>
        <hr className="border-border" />
        <div className="section-animate">
          <Projects />
        </div>
        <hr className="border-border" />
        <div className="section-animate">
          <Education />
        </div>
        <hr className="border-border" />
        <div className="section-animate">
          <Footer />
        </div>
      </div>
      <ChatButton />
    </main>
  );
}
