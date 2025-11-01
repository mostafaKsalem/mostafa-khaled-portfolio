import { motion } from "framer-motion";
import HtmlIcon from "../assets/images/html-icon.svg";
import CssIcon from "../assets/images/css-icon.svg";
import JsIcon from "../assets/images/js-icon.svg";
import ReactIcon from "../assets/images/react-icon.svg";

const coloredIcons = [
  { src: HtmlIcon, className: "text-[#FF4500]" },
  { src: CssIcon, className: "text-[#007FFF]" },
  { src: JsIcon, className: "text-[#FFD600]" },
  { src: ReactIcon, className: "text-[#61DAFB]" },
];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

const FloatingIcons = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none ">
      {Array.from({ length: 30 }).map((_, i) => {
        const iconObj = coloredIcons[i % coloredIcons.length];
        const size = random(20, 45);
        const opacity = random(0.05, 0.15);
        const duration = random(6, 12);
        const delay = random(0, 3);

        return (
          <motion.img
            key={i}
            src={iconObj.src}
            className={`absolute drop-shadow-lg ${iconObj.className}`}
            style={{
              width: `${size}px`,
              opacity,
              top: `${random(0, 100)}%`,
              left: `${random(0, 100)}%`,
            }}
            animate={{
              y: [0, random(-60, 60), 0],
              x: [0, random(-40, 40), 0],
              rotate: [0, random(-25, 25), random(-25, 25), 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
};

export default FloatingIcons;
