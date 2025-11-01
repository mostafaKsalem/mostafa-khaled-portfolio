import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import Website from "../assets/images/website.png";
import SinglePage from "../assets/images/single-page.png";

function Services() {
  return (
    <main className="flex flex-col mt-40 items-center justify-center">
      {/* Title */}
      <SectionTitle title="My Services" line="-bottom-2.5 w-50" />

      <section className="flex flex-col md:flex-row gap-20 mt-24 w-full max-w-5xl">
        {/* Service 1 */}
        <motion.div
          whileHover="hovered"
          animate={{
            borderColor: ["#f59e0b", "#3b82f6", "#10b981", "#ef4444", "#f59e0b"],
          }}
          transition={{
            duration: 4,
            ease: "circInOut",
            repeat: Infinity,
          }}
          className="flex flex-col items-center text-center w-62 border-4 border-amber-500 bg-white/5 backdrop-blur-sm p-6 rounded-2xl hover:scale-105 transition-transform duration-300"
        >
          <motion.img
            src={Website}
            alt="Website"
            className="h-24 mb-4"
            variants={{
              hovered: {
                rotate: 360,
                transition: { duration: 0.2, ease: "linear", repeat: 1 },
              },
            }}
          />
          <h3 className="text-lg font-semibold mb-2 text-primary">
            Web Development
          </h3>
          <p className="text-secondary/80">
            I can build a professional, responsive website using the latest
            technologies.
          </p>
        </motion.div>

        {/* Service 2 */}
        <motion.div
          whileHover="hovered"
          animate={{
            borderColor: ["#f59e0b", "#3b82f6", "#10b981", "#ef4444", "#f59e0b"],
          }}
          transition={{
            duration: 4,
            ease: "linear",
            repeat: Infinity,
          }}
          className="flex flex-col items-center text-center w-62 border-4 border-amber-500 bg-white/5 backdrop-blur-sm p-6 rounded-2xl hover:scale-105 transition-transform duration-300"
        >
          <motion.img
            src={SinglePage}
            alt="Single Page"
            className="h-24 mb-4"
            variants={{
              hovered: {
                rotate: 360,
                transition: { duration: 0.2, ease: "linear", repeat: 1 },
              },
            }}
          />
          <h3 className="text-lg font-semibold mb-2 text-primary">
            Single Page Application
          </h3>
          <p className="text-secondary/80">
            I can create a professional single page application using React JS
            and modern libraries.
          </p>
        </motion.div>
      </section>
    </main>
  );
}

export default Services;
