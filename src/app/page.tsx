import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";
import AboutContact from "@/components/AboutContact";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen w-full relative cursor-none sm:cursor-auto">
      <Cursor />
      <Navbar />
      {/* 
        The parent is relative so the absolute Overlay aligns correctly 
        with the ScrollyCanvas which establishes the 500vh height. 
      */}
      <div className="relative">
        <ScrollyCanvas />
        <Overlay />
      </div>
      <Projects />
      <AboutContact />
    </main>
  );
}
