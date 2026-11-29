import type { Metadata } from "next";
import { ContactCard } from "@/components/v2/ui/card";
import { EmailIcon, GitHubIcon, InstagramIcon, LinkedInIcon, XIcon } from "@/components/icons";
import CopyEmail from "@/components/v2/widgets/copy-email";
import { SOCIALS } from "@/lib/v2/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Yusuf Opoola by email, LinkedIn, GitHub or X.",
};

const items = [
  { name: "X", tagline: "Follow me on X!", link: SOCIALS.x, icon: <XIcon /> },
  { name: "GitHub", tagline: "Follow me on GitHub!", link: SOCIALS.github, icon: <GitHubIcon className="h-8 w-8 text-text" /> },
  { name: "LinkedIn", tagline: "Connect with me on LinkedIn!", link: SOCIALS.linkedin, icon: <LinkedInIcon /> },
  { name: "Instagram", tagline: "Follow me on Instagram!", link: SOCIALS.instagram, icon: <InstagramIcon /> },
  { name: "Email", tagline: "Send me an email!", link: SOCIALS.email, icon: <EmailIcon /> },
];

export default function Contact() {
  return (
    <>
      <header className="space-y-2 mt-28 mb-12">
        <h1 className="text-text font-semibold text-4xl md:text-6xl leading-[1.1] tracking-[-0.035em]">Contact.</h1>
        <p className="text-accent">If you have any questions, feel free to contact me.</p>
      </header>
      <div data-anim="reveal" className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <ContactCard key={item.name} {...item} />
        ))}
      </div>
      <div data-anim="reveal" className="mt-8 md:mb-[122px] flex flex-wrap items-center gap-3 text-accent">
        <span>Prefer to copy my email address?</span>
        <CopyEmail email={SOCIALS.emailAddress} />
      </div>
    </>
  );
}
