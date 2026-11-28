import Card from "@/components/ui/card";

const Pages = () => (
  <section className="section" aria-labelledby="pages-title" data-reveal>
    <h2 id="pages-title" className="section-title">
      Pages
    </h2>
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      <Card title="Projects" tagline="Unleashing my creative powers, one project at a time 🎨" href="/work" />
      <Card
        title="Experience"
        tagline="Bringing ideas to life, pixel by pixel, code by code 💡"
        href="/#experience"
      />
    </div>
  </section>
);

export default Pages;
