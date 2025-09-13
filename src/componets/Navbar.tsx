import Link from "next/link"
export default function Navbar(){
    return(
        <nav className="w-full flex px-2 h-12 items-center justify-between gap-2 border ">

            <div className=" text-xl font-[700] text-black">
                <Link href="/">IIEleventLabs</Link>
            </div>

            <div className="hidden grow-1">
               <div>
                 ALL the Urls
               </div>
            </div>

            <div className="  text-end">
                <div className="flex gap-2 justify-center px-2">
                <button className="
                hidden
                lg:block
                bg-gray-300 text-black
                rounded-full text-sm py-1 px-4">
                  Login
                </button>
                <button className="bg-black text-white rounded-full text-sm py-1 px-4">
                    Sign up
                </button>
                <button className="lg:hidden">
                    menu
                </button>
                </div>
            </div>
        </nav>
    )
}