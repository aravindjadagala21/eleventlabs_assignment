"use client"

import { useState } from "react"
type Props = {
    agents:React.ReactNode,
    music:React.ReactNode,
    text_speech:React.ReactNode
}
export default function Mainlayout({agents,music,text_speech}:Props){
    const [active,setActive] = useState<"agents" | "music" | "text_speech">("text_speech")
    return(
        <div className="w-full h-full min-h-[350px]  ">

      <nav className="border flex gap-2 justify-around">
        <button onClick={() => setActive("text_speech")}>text_speech</button>
        <button onClick={() => setActive("music")}>music</button>
        <button onClick={() => setActive("agents")}>agents</button>
      </nav>

        <main className="h-full">
        {active === "text_speech" && text_speech}
        {active === "music" && music}
        {active === "agents" && agents}
      </main>
      </div>
       
    )
}