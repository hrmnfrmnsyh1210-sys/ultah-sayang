import { motion } from "motion/react";
import photo1 from "../assets/images/photo1.png";
import photo2 from "../assets/images/photo2.png";
import photo3 from "../assets/images/photo3.png";
import photo4 from "../assets/images/photo4.png";
import photo5 from "../assets/images/photo5.png";
import photo6 from "../assets/images/photo6.png";

const photos = [
  {
    id: 1,
    url: photo1,
    rotation: -2,
  },
  {
    id: 2,
    url: photo2,
    rotation: 3,
  },
  {
    id: 3,
    url: photo3,
    rotation: -1,
  },
  {
    id: 4,
    url: photo4,
    rotation: 2,
  },
  {
    id: 5,
    url: photo5,
    rotation: -3,
  },
  {
    id: 6,
    url: photo6,
    rotation: 1,
  },
];

export default function Gallery() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="font-serif text-4xl md:text-5xl text-warm-text mb-4">
          Bukti <span className="italic text-rose-800">Kebucinan Kita</span>
        </h2>
        <p className="text-warm-text/70 max-w-2xl mx-auto">
          Kumpulan muka gemes kamu, komuk random kita, dan momen-momen manis.
          Makasih ya udah selalu bikin hari-hariku berwarna! 🥰
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-14">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex justify-center"
          >
            <div
              className="photo-frame w-full max-w-sm"
              style={{ transform: `rotate(${photo.rotation}deg)` }}
            >
              <div className="aspect-[4/5] overflow-hidden bg-gray-100">
                <img
                  src={photo.url}
                  alt="Kenangan kita"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
