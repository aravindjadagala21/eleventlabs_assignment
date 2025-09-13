import Image from "next/image";
import Navbar from "@/componets/Navbar";
import HeroSection from "@/componets/HeroSection";
import Mainlayout from "@/componets/mainsection";
import Container from "@/componets/Container";
export default function Home() {
  return (
  <main className="w-full min-h-full  flex flex-col  items-center">
    <div className="w-[375px] h-full flex flex-col">
      <div>
    <Navbar/>
    <HeroSection/>
    </div>

    <div className="w-full  grow-1">
    <Mainlayout/>
    </div>

     <Container/>
    </div>
   
  </main>
  );
}



