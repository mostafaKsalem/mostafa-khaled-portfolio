import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ReactIcon from "../assets/images/react-icon.png";
import WhatsApp from "../assets/images/whatsapp.png";

function Footer() {
  return (
    <div className="flex justify-between items-center w-full h-14 bg-black/40 backdrop-blur-sm px-4">
      <p className=" flex gap-2">
        This website was made by{" "}
        <motion.img
          src={ReactIcon}
          alt="React icon"
          width="28"
          height="28"
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 5, // adjust speed (lower = faster)
            ease: "linear",
          }}
        />{" "}
      </p>

      <Link
        to="https://wa.me/+201150284664?text=Chat with Mostafa"
        target="_blank"
        rel="noopener noreferrer"
        className="h-10 w-fit m-2 p-2 bg-primary rounded"
      >
        <img src={WhatsApp} alt="whatsapp" width="24"  />
      </Link>
    </div>
  );
}

export default Footer;
