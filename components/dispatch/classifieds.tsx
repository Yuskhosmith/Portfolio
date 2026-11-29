import { ArrowUpRightIcon } from "@/components/icons";
import { SITE, SOCIALS } from "@/lib/data";
import CopyAddress from "./copy-address";
import TearTabs, { type Tab } from "./tear-tabs";

const handle = (url: string, at = "") => at + url.replace(/\/$/, "").split("/").pop();

const TABS: Tab[] = [
  { label: "Email", detail: "tap to copy", copy: SOCIALS.emailAddress },
  { label: "LinkedIn", detail: handle(SOCIALS.linkedin), href: SOCIALS.linkedin },
  { label: "GitHub", detail: handle(SOCIALS.github), href: SOCIALS.github },
  { label: "X", detail: handle(SOCIALS.x, "@"), href: SOCIALS.x },
  { label: "Instagram", detail: handle(SOCIALS.instagram, "@"), href: SOCIALS.instagram },
];

const Classifieds = () => (
  <section id="classifieds" className="d-section" aria-labelledby="classifieds-title">
    <div className="d-wrap">
      <div className="d-head">
        <h2 id="classifieds-title">
          <i>Classifieds</i>
        </h2>
        <span className="d-head__num">§ 06 — Contact</span>
      </div>
      <div className="d-board">
        <div className="d-flyer" data-anim="reveal">
          <span className="d-tape" aria-hidden="true" />
          <p className="d-kicker">Wanted</p>
          <h3>
            Hard problems,
            <br />
            <i>good people.</i>
          </h3>
          <p>{SITE.pitch} Take a&nbsp;tab&nbsp;↓</p>
          <TearTabs tabs={TABS} />
        </div>
        <div className="d-say" data-anim="reveal">
          <p className="d-kicker">
            <span className="d-hl">Reply</span>Email is fastest
          </p>
          <h3>
            Say <i>hello.</i>
          </h3>
          <p>Got a role, a project or just a question? Write an email, or take a tab from the flyer.</p>
          <div className="d-btns">
            <a href={SOCIALS.email} className="d-btn d-btn--fill" data-magnetic>
              Write an email <ArrowUpRightIcon className="d-ic" />
            </a>
            <CopyAddress email={SOCIALS.emailAddress} />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Classifieds;
