import Image from "next/image";
import style from "./about.module.css"
import sanjib from "../../../public/Sanjib.jpeg"
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "About Page",
  description: "Learning Meta Data",
  authors: [
    { name: "Sanjib" },
    {
      name: "SG",
      url:"goole.com"
    }],
  keywords:['nextjs','reactjs','fullstack']
};


const About = async () => {
    return (
      <>
        <h1 className={`${style["about-heading"]} ${style.hello}`}>
          This is About Us Page
        </h1>
        <div className="w-200 h-200 border-8 border-zinc-950 bg-amber-200 relative">
          <Image
            // src="/Sanjib.jpeg"
            src={sanjib}
            // width={500}
            // height={500}
            alt="Sanjib"
            fill={true}
            className="p-30 rounded-full object-cover"
            quality={75}
            loading="eager"
            placeholder="blur"
            blurDataURL=""
          />
        </div>
      </>
    );
}

export default About;