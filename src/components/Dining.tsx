import AnimatedSection, { AnimatedElement } from "./AnimatedSection";

const highlights = [
  { icon: "🍽️", label: "Home-Style Cuisine" },
  { icon: "🎉", label: "Event Catering" },
  { icon: "☕", label: "All-Day Dining" },
];

const Dining = () => (
  <AnimatedSection id="dining" className="py-24 md:py-32 bg-resort-cream">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <AnimatedElement className="text-center mb-16">
        <p className="text-resort-gold text-xs uppercase tracking-[0.3em] mb-4 font-body">Food & Dining</p>
        <h2 className="font-heading text-4xl md:text-5xl text-resort-text font-light mb-6">
          The Food Alone is Worth the Trip
        </h2>
        <p className="text-resort-text/70 font-body max-w-2xl mx-auto leading-relaxed">
          Guests say it twice — and we take that seriously. From hearty local
          flavors to curated meals for your events, dining at SSG Ranikheth Retreat is an
          experience in itself. Pradeep's food recommendations are legendary among our guests.
        </p>
      </AnimatedElement>

      <div className="grid md:grid-cols-2 gap-6 mb-16">
        <AnimatedElement>
          <img
            src="https://i.ibb.co/nqLT5cnh/pic4.jpg"
            alt="Dining at SSG Ranikheth Retreat"
            className="w-full aspect-[4/3] object-cover rounded-2xl"
            loading="lazy"
          />
        </AnimatedElement>
        <AnimatedElement>
          <img
            src="https://i.ibb.co/Kj8wWd2f/pic5.jpg"
            alt="Food at SSG Ranikheth Retreat"
            className="w-full aspect-[4/3] object-cover rounded-2xl"
            loading="lazy"
          />
        </AnimatedElement>
      </div>

      <AnimatedElement>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {highlights.map((h) => (
            <div key={h.label} className="flex items-center gap-2 text-resort-text/80 font-body">
              <span className="text-2xl">{h.icon}</span>
              <span className="text-sm uppercase tracking-wider">{h.label}</span>
            </div>
          ))}
        </div>
      </AnimatedElement>
    </div>
  </AnimatedSection>
);

export default Dining;
