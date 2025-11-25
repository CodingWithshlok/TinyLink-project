import Image from "next/image";
import React from "react";
import vector from "../public/images.jpg";
import localFont from "next/font/local";
import { Poppins } from "next/font/google";
import Link from "next/link";

// Poppins-ExtraBold.ttf
const poppins = localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",
  variable: "--font--poppins",
  weight: "800 900",
});

export default function Home() {
  return (
    <div>
      <main className="bg-purple-100">
        <section className="grid grid-cols-2 h-[50vh]">
          <div className=" flex flex-col gap-4 items-center jusitfy-center">
            <p className={`text-3xl font-bold ${poppins.className} p-4`}>
              The Best Url Shortener in the market
            </p>
            <p className="px-16">
              we are the most straightforword url Shortener in the world,Most of
              the url shortner will track you or ask you to give your ditails
              for login. We understand your needs and hence we have created this
              uRL shortner
            </p>
             <div className='flex gap-3'>
                        <Link href="/shorten"><button className='bg-purple-500 py-2  font-bold rounded-lg shadow-lg p-3 text-white'>
                            Try Now
                        </button></Link>
                         <Link href="/github"><button className='bg-purple-500  py-2 font-bold rounded-lg shadow-lg p-3 text-white'>Github</button> </Link>
                    </div>
          </div>
          <div className=" flex justify-start relative">
            <Image
              className="mix-blend-darken"
              alt="an Image of a vector"
              src={vector}
              fill={true}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
