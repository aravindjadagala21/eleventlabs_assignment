"use client"
import { useState } from "react"
import Text_Speech from "./text-speech"
import Music from "./music"
import Agents from "./agents"

const navbar = [
  { text: "Text_Speech", element: <Text_Speech /> },
  { text: "Music", element: <Music /> },
  { text: "Agents", element: <Agents /> },
  { text: "SPEECH TO TEXT", element: <div>Speech to Text Component</div> },
  { text: "DUBBING", element: <div>Dubbing Component</div> },
  { text: "VOICE CLONING", element: <div>Voice Cloning Component</div> },
  { text: "ELEVENREADER", element: <div>ElevenReader Component</div> },
] as const

type Tab = typeof navbar[number]["text"]

export default function Mainlayout() {
  const [active, setActive] = useState<Tab>("Text_Speech")

  return (
    <div className="w-full h-full flex flex-col my-3">

      <nav className="flex gap-2 justify-around overflow-x-scroll scrollbar-hide px-1 py-4">
        {navbar.map(({ text }) => (
          <button
            className={`inline-block border text-nowrap p-1 px-2 rounded-xl ${
              active === text ? "bg-gray-200 text-black" : ""
            }`}
            key={text}
            onClick={() => setActive(text)}
          >
            {text}
          </button>
        ))}
      </nav>

      
      <main className="min-h-90 rounded-3xl shadow-xl overflow-hidden">
        {navbar.map(({ text, element }) => (
          <div key={text}>{active === text && element}</div>
        ))}
      </main>
    </div>
  )
}
