import AnimatedSection, { AnimatedElement } from "./AnimatedSection";

const amenities = [
  { icon: "🏊", title: "Swimming Pool", desc: "Dive into crystal-clear waters" },
  { icon: "🔥", title: "Bonfire Nights", desc: "Evenings under the stars" },
  { icon: "🌄", title: "Valley Views", desc: "Rooms that wake you up right" },
  { icon: "🍽️", title: "In-House Dining", desc: "Meals that become memories" },
  { icon: "🅿️", title: "Ample Parking", desc: "Hassle-free arrivals" },
  { icon: "📍", title: "Prime Location", desc: "Minutes from Kalimpong city" },
];

const Amenities = () => (
  <AnimatedSection className="py-24 md:py-32 bg-resort-dark">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <AnimatedElement className="text-center mb-16">
        <p className="text-resort-gold text-xs uppercase tracking-[0.3em] mb-4 font-body">Amenities</p>
        <h2 className="font-heading text-4xl md:text-5xl text-resort-cream font-light">
          Everything You Need to Celebrate, Relax & Unwind
        </h2>
      </AnimatedElement>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {amenities.map((a) => (
          <AnimatedElement key={a.title}>
            <div className="bg-resort-green-deep rounded-2xl p-8 border border-resort-gold/5 hover:border-resort-gold/30 hover:-translate-y-1 transition-all duration-500 group">
              <span className="text-4xl mb-4 block">{a.icon}</span>
              <h3 className="font-heading text-xl text-resort-gold mb-2">{a.title}</h3>
              <p className="text-resort-cream/60 font-body text-sm">{a.desc}</p>
            </div>
          </AnimatedElement>
        ))}
      </div>
    </div>
  </AnimatedSection>
);

export default Amenities;
