import { Github, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import WhatsApp from "../assets/images/whatsapp.png";

function SocialIcons() {
  return (
    <div className="flex gap-6 items-center">
      <motion.div
        whileHover={{
          scale: 1.2,
          rotate: 360,
          transition: { duration: 0.2, ease: "easeInOut" },
        }}
        className="h-10 w-fit m-2 p-2 bg-primary rounded"
      >
        <Link to="https://www.linkedin.com/in/mostafa-khaled-b728311a4/">
          <Linkedin />
        </Link>
      </motion.div>
      <motion.div
        whileHover={{
          scale: 1.2,
          rotate: 360,
          transition: { duration: 0.2, ease: "easeInOut" },
        }}
        className="h-10 w-fit m-2 p-2 bg-primary rounded"
      >
        <Link to="https://github.com/mostafaKsalem">
          <Github />
        </Link>
      </motion.div>
      <motion.div
        whileHover={{
          scale: 1.2,
          rotate: 360,
          transition: { duration: 0.2, ease: "easeInOut" },
        }}
        className="h-10 w-fit m-2 p-2 bg-primary rounded"
      >
        <Link
          to="https://wa.me/+201150284664?text=Chat with Mostafa"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={WhatsApp} alt="whatsapp" width="24" height="24"  />
        </Link>
      </motion.div>
    </div>
  );
}

export default SocialIcons;
