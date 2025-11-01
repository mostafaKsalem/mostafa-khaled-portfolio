import { Link } from "react-router-dom";
import ContactField from "../components/ContactField";
import SectionTitle from "../components/SectionTitle";
import { Mail, Github, Linkedin } from "lucide-react";
import { useState } from "react";
function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("sending");

    const formData = new FormData(e.target);
    const response = await fetch("https://formspree.io/f/xeoprnby", {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      setStatus("success");
      e.target.reset(); // clear the form
    } else {
      setStatus("error");
    }
  };
  return (
    <div className="flex flex-col items-center">
      <SectionTitle title="Contact Me" line=" -bottom-1 w-50" />
      <section
        id="contact"
        className="text-secondary-800 py-20 px-6 md:px-16 lg:px-28 mt-10"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-8 text-secondary">
            Get in Touch
          </h2>
          <p className="text-secondary/80 mb-10">
            Have a project in mind or just want to say hello? Fill out the form
            below or connect with me on social media.
          </p>

          {/* Contact form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 text-left"
          >
            <ContactField name="Name" />
            <ContactField name="Email" />

            <div>
              <label htmlFor="message" className="block mb-1 font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-primary text-white py-2 px-6 rounded-xl hover:bg-primary/80 hover:cursor-pointer transition duration-300 font-medium"
            >
              Send Message
            </button>
          </form>

          {/* Social links */}
          <div className="flex justify-center gap-6 mt-10">
            <Link
              to="mailto:mostafaadevv@gmail.com"
              className="text-secondary/50 hover:text-amber-500 transition"
            >
              <Mail size={28} />
            </Link>
            <Link
              to="https://github.com/mostafaKsalem"
              target="_blank"
              rel="noreferrer"
              className="text-secondary/50 hover:text-amber-500 transition"
            >
              <Github size={28} />
            </Link>
            <a
              href="https://www.linkedin.com/in/mostafa-khaled-b728311a4/"
              target="_blank"
              rel="noreferrer"
              className="text-secondary/50 hover:text-amber-500 transition"
            >
              <Linkedin size={28} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
