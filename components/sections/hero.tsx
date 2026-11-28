import Image from "next/image";
import { Pill } from "@/components/ui/card";
import { GitHubIcon, ResumeIcon } from "@/components/icons";
import { SOCIALS } from "@/lib/data";

const pills = [
  { name: "GitHub", icon: <GitHubIcon />, link: SOCIALS.github },
  { name: "Resume", icon: <ResumeIcon />, link: SOCIALS.resume },
];

const Hero = () => (
  <section className="flex flex-col-reverse mt-32 mb-16 py-10 md:flex-row md:justify-between justify-center items-center">
    <div className="md:w-8/12 space-y-6 animate-fade-up">
      <div className="lg:space-y-4">
        <p className="font-semibold text-center text-lg md:text-xl md:text-left text-text/50">
          <span>Hi, I am </span>
          <span className="text-text">Yusuf Opoola</span>
        </p>
        <h1 className="text-text font-semibold text-center text-4xl md:text-6xl md:text-left leading-normal">
          Full-stack web developer
        </h1>
      </div>
      <div className="flex items-center justify-center md:justify-start gap-x-3 gap-y-2 flex-wrap">
        {pills.map((item) => (
          <Pill key={item.name} {...item} />
        ))}
      </div>
    </div>

    <div className="flex items-center justify-center md:justify-start mx-auto mb-4 md:mb-0 animate-fade-up [animation-delay:150ms]">
      <Image
        className="w-[200px] h-[200px] object-cover"
        src="/images/headshot.png"
        alt="Portrait of Yusuf Opoola"
        width={200}
        height={200}
        priority
      />
    </div>
  </section>
);

export default Hero;
