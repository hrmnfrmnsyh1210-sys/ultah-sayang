import { motion } from "motion/react";
import { Heart } from "lucide-react";
import Typewriter from "./Typewriter";
import LoveParticles from "./LoveParticles";
import { useState } from "react";

export default function Letter() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <section className="py-32 px-6 md:px-12 relative overflow-hidden">
      <LoveParticles />
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-rose-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 transform translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          onViewportEnter={() => setIsVisible(true)}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="bg-white p-8 md:p-16 rounded-3xl shadow-xl border border-rose-50 relative"
        >
          {/* Wax seal decoration */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-rose-800 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
            <Heart className="text-white" size={24} fill="currentColor" />
          </div>

          <div className="font-serif text-lg md:text-xl leading-loose text-warm-text/90 mt-8 space-y-6">
            <motion.p
              className="text-2xl font-serif italic text-rose-800 min-h-12"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Typewriter
                text="Halo Sayangku Cintaku,"
                delay={300}
                speed={60}
                shouldStart={isVisible}
              />
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Typewriter
                text="Happy birthday yaa! 🎉 Cieee nambah tua. Tapi tenang aja, mau nambah umur berapa pun, kamu tetep cewek paling cantik dan gemesin di mataku hehe."
                delay={2000}
                speed={30}
                shouldStart={isVisible}
              />
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Typewriter
                text="Makasih ya udah sabar banget ngadepin aku yang kadang kurang peka atau suka iseng nyebelin. Dan makasih juga udah selalu bikin aku ketawa sama tingkah random dan ngambek-ngambek lucu kamu. Aku beneran beruntung banget bisa punya kamu."
                delay={5000}
                speed={25}
                shouldStart={isVisible}
              />
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Typewriter
                text="Semoga di umur yang baru ini, kamu makin bahagia, rezekinya lancar (biar bisa upgrade Iphone), makin sayang sama aku, dan semua yang kamu pengenin bisa cepet kecapai. Pokoknya kamu tuh the best deh, ngalahin cantiknya bidadari mana pun!"
                delay={10000}
                speed={25}
                shouldStart={isVisible}
              />
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Typewriter
                text="Maaf ya kalau kadonya biasa aja, tapi percayalah ini dibikinnya full senyum sambil mikirin kamu lho. I love you sayangku cintaku 💖"
                delay={15000}
                speed={30}
                shouldStart={isVisible}
              />
            </motion.p>

            <motion.div
              className="pt-8 text-right"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <motion.p
                className="italic mb-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Typewriter
                  text="Dari cowok yang paling sayang sama kamu,"
                  delay={19000}
                  speed={30}
                  shouldStart={isVisible}
                />
              </motion.p>
              <motion.p
                className="font-bold text-2xl text-rose-800"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Typewriter
                  text="Pacarmu yang Paling Ganteng"
                  delay={21000}
                  speed={50}
                  shouldStart={isVisible}
                />
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
