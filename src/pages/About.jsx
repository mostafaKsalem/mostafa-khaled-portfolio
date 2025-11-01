import HtmlIcon from "../assets/images/html-icon.svg";
import CssIcon from "../assets/images/css-icon.svg";
import JsIcon from "../assets/images/js-icon.svg";
import ReactIcon from "../assets/images/react-icon.svg";
import Programmer from "../assets/images/prog-illust.png";
import { motion } from "framer-motion";
import Services from "../components/Services";
import SectionTitle from "../components/SectionTitle";

function About() {
  return (
    <div className="relative flex px-4 sm:px-2 md:px-0 lg:px-0 mt-80 justify-center items-center w-full ">
      <motion.img
        src={Programmer}
        alt="Programmer"
        className=" hidden lg:block h-96 absolute left-0  "
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 4,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />
      <section className="flex flex-col max-w-2xl  items-center">
        <SectionTitle title="About Me" />
        <p className="mt-10 text-2xl w-fit font-normal text-white/80 text-center">
          I'm a Front-End web developer with 2+ years of experience, Specialized
          in creating high performance web applications using React JS with a
          clean code and high-quality delivery.{" "}
        </p>
        <p className="mt-10 text-2xl w-fit font-normal text-white/80 text-center">
          I'm have 1 year experience in designing mobile applications with
          flutter.
        </p>
        <h3 className="text-primary font-semibold text-2xl mt-10">
          My main skills:
        </h3>
        <div className="flex gap-6 mt-6">
          <img
            src={HtmlIcon}
            alt="Html"
            className=" w-10 transition-transform hover:scale-110"
          />
          <img
            src={CssIcon}
            alt="Css"
            className=" w-10 transition-transform hover:scale-110"
          />
          <img
            src={JsIcon}
            alt="Java script"
            className=" w-10 transition-transform hover:scale-110"
          />
          <img
            src={ReactIcon}
            alt="React"
            className=" w-10 transition-transform hover:scale-110"
          />
        </div>
        <Services />
      </section>

      <motion.img
        src={Programmer}
        alt="Programmer"
        className=" hidden lg:block h-96 absolute right-0 "
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 4,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />
    </div>
  );
}

export default About;
