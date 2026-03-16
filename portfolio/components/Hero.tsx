import { motion } from "motion/react";

import { styles } from "@/app/styles";
import { ComputersCanvas } from "./canvas";

export default function Hero() {
  return (
    <section className="relative w-full h-screen mx-auto">
      <div
        className={`${styles.paddingX} absolute inset-0 top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-5`}
      >
        <div className={"flex flex-col justify-center items-center mt-5"}>
          <div className="w-5 h-5 rounded-full bg-[#915eff]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>
        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className="text-[#915eff]">Niels</span>
          </h1>
          <p className={`${styles.heroSubText} text-white-100 mt-2`}>
            I create immersive web experiences <br className="sm:block hidden" /> that blend creativity with functionality.
          </p>
        </div>
      </div>
      
      <div className="absolute inset-0">
        <ComputersCanvas />
      </div>

      <div className="absolute bottom-[8rem] xs:bottom-[2.5rem] w-full flex justify-center items-center z-10">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-white flex justify-center items-start p-2 text-white">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-white mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
}
