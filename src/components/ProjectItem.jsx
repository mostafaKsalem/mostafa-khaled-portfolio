import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

function ProjectItem({ name, description, image, live, github }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className=" relative group flex flex-col gap-4 border rounded-xl border-secondary/20 bg-[#1B1D1F] p-6
        items-center hover:shadow-lg hover:shadow-secondary/20 hover:-translate-y-2
        transition-all duration-300 w-full mt-20 overflow-hidden"
    >
      <motion.img
        src={image}
        className="w-full object-cover rounded-lg opacity-90 group-hover:opacity-40 transition duration-300"
        transition={{ duration: 0.4 }}
      />

      {/* Blur background */}
      <div className="absolute inset-0 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500" />

      {/* Buttons  */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        whileHover={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 flex justify-center items-center gap-4 opacity-0 group-hover:opacity-100"
      >
        <Link
          to={live}
          className="px-4 py-2 bg-primary rounded-lg font-semibold shadow-lg transition flex items-center gap-2"
        >
          Live Demo <ExternalLink size={18} />
        </Link>

        <Link
          to={github}
          className="px-4 py-2  border border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-secondary transition flex items-center gap-2"
        >
          GitHub <Github size={18} />
        </Link>
      </motion.div>

      <h2 className="text-2xl font-semibold text-primary text-center">
        {name}
      </h2>

      <p className="text-secondary/70 text-center text-sm font-semibold">
        {description}
      </p>
    </motion.div>
  );
}

export default ProjectItem;
