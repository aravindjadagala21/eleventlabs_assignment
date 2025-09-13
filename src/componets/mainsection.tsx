"use client"
import { useState } from "react"
import Text_Speech from "./text-speech"
import Musicsec from "./music"
import Agents from "./agents"

const navbar = ['text_speech','music','agents','text_speech','music','agents'] as const
type Tab = typeof navbar[number]
export default function Mainlayout(){
    const [active,setActive] = useState<Tab>("text_speech")
    return(
        <div className="w-full h-full flex flex-col  my-3 ">

      <nav className=" flex gap-2 justify-around overflow-x-scroll scrollbar-hide px-1 py-4">
        {navbar.map((text)=><button
        className="inline-block border text-nowrap p-1 px-2 rounded "
         key={text} onClick={() => setActive(text)}>{text}</button>) }
      </nav>

        <main className="grow-1 rounded-3xl shadow-xl overflow-hidden ">
        {active === "text_speech" && <Text_Speech/>}
        {active === "music" && <Musicsec/>}
        {active === "agents" && <Agents/>}
      </main>
      </div>
       
    )
}