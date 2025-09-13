"use client";

import { useState, useRef, useEffect } from "react";
import { CgPlayButton } from "react-icons/cg";
import { ChevronDown } from "lucide-react";
import { IoIosPause } from "react-icons/io";
import ReactCountryFlag from "react-country-flag";

const navbar = [
  "samara | Narrate a story",
  "2 speakers | Create a dialogue",
  "Announcer | Voiceover a game",
  "Segeant | play a drill sergeant",
] as const;

type Tab = typeof navbar[number];

type Language = {
  code: string;
  label: string;
};

const languages: Language[] = [
  { code: "US", label: "English" },
  { code: "ZA", label: "Afrikaans" },
  { code: "AE", label: "Arabic" },
  { code: "AM", label: "Armenian" },
  { code: "IN", label: "Assamese" },
  { code: "AZ", label: "Azerbaijani" },
];

export default function Text_Speech() {
  const [active, setActive] = useState<Tab>("samara | Narrate a story");
  const [selected, setSelected] = useState<Language>(languages[0]);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [playpause, setPlaypause] = useState(true); 
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [progress, setProgress] = useState(0);

  const audioUrlRef = useRef<string>(""); 

  useEffect(() => {
    setPlaypause(true);
  }, [text, selected]);

  async function handleSubmit() {
    if (playpause) {
      if (!text.trim()) {
        alert("Please enter some text!");
        return;
      }

      // const response = await fetch("/api/tts", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ text, language: selected.code, style: active }),
      // });

      // if (!response.ok) {
      //   console.error("API Error");
      //   return;
      // }

      // const data = await response.json();
      // const audioUrl = data.audioUrl;
      const audioUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

      audioUrlRef.current = audioUrl;

      
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }

      audioRef.current = new Audio(audioUrl);
      audioRef.current.addEventListener("timeupdate", () => {
  if (audioRef.current) {
    const percent =
      (audioRef.current.currentTime / audioRef.current.duration) * 100;
    setProgress(percent);
  }
});
      audioRef.current.play();
      setPlaypause(false);
    } else {
      if (audioRef.current) {
        if (audioRef.current.paused) {
          audioRef.current.play();
        } else {
          audioRef.current.pause(); 
        }
      }
    }
  }

  return (
    <div className="w-full h-full flex flex-col p-3
     bg-gray-100 "
      style={{
    }}
     >
      <div className="w-full bg-white shadow-md rounded-2xl flex flex-col">
        <div className="flex flex-col flex-1">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="resize-none w-full min-h-[200px] p-4 outline-0 border-0"
            name="input_text"
            id="input_text"
            placeholder="Enter the text....."
          />

          <div className="py-2 w-full">
            <nav className="p-2 flex w-full overflow-x-scroll scrollbar-hide">
              {navbar.map((tab) => (
                <button
                  className={`inline-block border text-nowrap p-1 ml-1 rounded-xl ${
                    active === tab ? "bg-gray-200" : ""
                  }`}
                  key={tab}
                  onClick={() => setActive(tab)}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>
        </div>

     
            <div className="w-full h-0.5 bg-gray-200 rounded">
            <div
                className="h-0.5 bg-gray-500 rounded"
                style={{ width: `${progress}%` }}
            />
            </div>

        <div className="p-3 px-4 flex justify-between">
          
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="border rounded-full px-2 py-1 flex items-center justify-between bg-white shadow-sm"
            >
              <ReactCountryFlag
                countryCode={selected.code}
                svg
                style={{ fontSize: "1.5em", borderRadius: "50%" }}
              />
              <ChevronDown size={18} />
            </button>

            {open && (
              <div className="absolute mt-2 w-48

               border rounded-lg bg-white shadow-md z-10 max-h-60 overflow-y-auto">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setSelected(lang);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-100 ${
                      selected.code === lang.code ? "bg-gray-100" : ""
                    }`}
                  >
                    <ReactCountryFlag
                      countryCode={lang.code}
                      svg
                      style={{ fontSize: "1.5em", borderRadius: "50%" }}
                    />
                    <span className="text-sm font-medium">
                      {lang.label.toUpperCase()}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={handleSubmit}
            className="bg-black w-[40px] h-[40px] flex justify-center items-center rounded-full"
          >
            {!audioRef.current?.paused ? (
              <CgPlayButton size={28} color="white" />
            ) : (
              <IoIosPause size={28} color="white" />
            )}
          </button>
        </div>
      </div>

      
      <div className="p-2 h-full text-center flex justify-center items-center">
        Powered by Elevent v3 (alpha)
      </div>
    </div>
  );
}
