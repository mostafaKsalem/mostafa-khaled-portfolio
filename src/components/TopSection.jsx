import { Typewriter } from "react-simple-typewriter";
import Hello from "../assets/images/Hello.gif";
import Button from "./Button";
import SocialIcons from "./SocialIcons";
import { HashLink } from "react-router-hash-link";
function TopSection() {
  return (
    <div className="flex flex-col gap-4 mt-24 px-4 md:px-10 lg:px-20 ">
      <div className="flex gap-2 items-center">
        <h2 className="text-2xl text-secondary font-semibold flex gap-1  ">
          Hello
          <img src={Hello} alt="Hello" width="20px" />, I'm{" "}
        </h2>
      </div>
      <h1 className="text-2xl text-primary font-bold min-w-[200px] h-14">
        {" "}
        Mostafa Khaled
      </h1>
      <section className="flex gap-2 mt-2 text-3xl font-semibold">
        <span className="text-secondary w-30">
          <Typewriter
            words={["Frontend"]}
            typeSpeed={120}
            deleteSpeed={80}
            delaySpeed={1500}
            loop={true}
          />
        </span>
        <span className="text-primary">Developer</span>
      </section>
      <p className="text-xl mt-2 text-secondary/80">+2 Years of experience</p>
      <SocialIcons />
      <HashLink to="#contact" smooth >
        <Button title="Contact" width="w-50" />
      </HashLink>
    </div>
  );
}

export default TopSection;
