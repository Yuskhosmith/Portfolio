import Card from "@/components/v2/ui/card";

const Pages = () => (
  <section className="section" aria-labelledby="pages-title" data-anim="reveal">
    <h2 id="pages-title" className="section-title">
      Pages
    </h2>
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      <Card title="Projects" tagline="Unleashing my creative powers, one project at a time 🎨" href="/v2/work" />
      <Card
        title="Experience"
        tagline="Bringing ideas to life, pixel by pixel, code by code 💡"
        href="/v2#experience"
      />
    </div>
  </section>
);

export default Pages;
