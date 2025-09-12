
export default function HeroSection(){
    return(
        <section className="p-5 border flex flex-col gap-5">
            <h1 className="text-3xl font-[500] text-center">
                The most realistic voice AI platform
            </h1>
            <p className="text-center">
                AI voice models and products powering millions 
                of developers, creators, and enterprises. From 
                low‑latency conversational agents to the leading AI 
                voice generator for voiceovers and audiobooks.
            </p>
            <div className="flex justify-around gap-5 flex-wrap">

                <div className=" ">
                <button className="bg-black text-white rounded-full py-2 px-3 font-bold">
                    SIGN UP
                </button>
                </div>

                <div className="">
                <button className="bg-gray-200 text-black rounded-full py-2 px-3 font-bold">
                    CONTACT SALES
                </button>
                </div>

            </div>
        </section>
    )
}