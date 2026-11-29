import Link from "next/link";
import { SITE } from "@/lib/data";
import { ESTABLISHED, edition } from "@/lib/dispatch";
import EditionDate from "./edition-date";

const Masthead = () => {
  const today = edition();
  return (
    <header id="masthead" className="d-wrap d-mast">
      <div className="d-mast__top">
        <p className="d-mast__meta">
          Vol. {today.volume} — No. {today.number}
          <br />
          Est. {ESTABLISHED} · Free
        </p>
        <Link href="/" className="d-logo" aria-label={`The YSK Dispatch, ${SITE.name}'s portfolio, front page`}>
          The <i>YSK</i> Dispatch
        </Link>
        <p className="d-mast__meta d-mast__meta--r">
          {SITE.location}
          <br />
          <EditionDate initial={today.date} />
        </p>
      </div>
      <div className="d-dbl" />
    </header>
  );
};

export default Masthead;
