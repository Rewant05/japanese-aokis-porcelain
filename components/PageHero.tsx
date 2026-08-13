type PageHeroProps = {
  eyebrow: string;
  title: string;
  copy: string;
};

export function PageHero({ eyebrow, title, copy }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 md:pb-20 md:pt-40">
      <div className="absolute inset-x-0 top-0 h-full opacity-50 blueprint" />
      <div className="section-shell relative">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display-title mt-5 max-w-4xl text-5xl text-indigoInk md:text-7xl">
          {title}
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-sumi/78">{copy}</p>
      </div>
    </section>
  );
}
