import Image from "next/image";
import Navbar from "@/componets/Navbar";
import HeroSection from "@/componets/HeroSection";
export default function Home() {
  return (
  <main className="w-full  border min-h-screens flex flex-col justify-center items-center">
    <div className="max-w-[375px]">
    <Navbar/>
    <HeroSection/>
    </div>
  </main>
  );
}
