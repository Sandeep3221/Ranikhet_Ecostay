import AnimatedSection, { AnimatedElement } from "./AnimatedSection";

const highlights = [
  { icon: "🛏️", label: "Cozy Rooms" },
  { icon: "🌄", label: "Valley Views" },
  { icon: "🧼", label: "Pristine Interiors" },
  { icon: "📶", label: "Modern Amenities" },
];

const rooms = [
  {
    img: "https://i.ibb.co/FQrxNWx/pic2.jpg",
    title: "Valley View Rooms",
    desc: "Wake up to panoramic Kalimpong hillside views from the comfort of your bed.",
  },
  {
    img: "https://i.ibb.co/Kz74bhvs/pic3.jpg",
    title: "Immaculate & Comfortable",
    desc: "Thoughtfully designed spaces with top-tier sanitation and warm hospitality built in.",
  },
];

const Rooms = () => (
  <AnimatedSection id="stay" className="py-24 md:py-32 bg-resort-green-dark">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <AnimatedElement className="text-center mb-16">
        <p className="text-resort-gold text-xs uppercase tracking-[0.3em] mb-4 font-body">Accommodations</p>
        <h2 className="font-heading text-4xl md:text-5xl text-resort-cream font-light">
          Rest in Comfort, Wake Up to the Hills
        </h2>
      </AnimatedElement>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {rooms.map((room) => (
          <AnimatedElement key={room.title}>
            <div className="group rounded-2xl overflow-hidden bg-resort-green-deep/50 border border-resort-gold/5 hover:border-resort-gold/20 transition-all duration-500">
              <img
                src={room.img}
                alt={room.title}
                className="w-full aspect-[4/3] object-cover group-hover:scale-[1.02] transition-transform duration-700"
                loading="lazy"
              />
              <div className="p-6 md:p-8">
                <h3 className="font-heading text-2xl text-resort-gold mb-3">{room.title}</h3>
                <p className="text-resort-cream/70 font-body leading-relaxed">{room.desc}</p>
              </div>
            </div>
          </AnimatedElement>
        ))}
      </div>

      <AnimatedElement>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {highlights.map((h) => (
            <div key={h.label} className="flex items-center gap-2 text-resort-cream/80 font-body">
              <span className="text-2xl">{h.icon}</span>
              <span className="text-sm uppercase tracking-wider">{h.label}</span>
            </div>
          ))}
        </div>
      </AnimatedElement>
    </div>
  </AnimatedSection>
);

export default Rooms;
