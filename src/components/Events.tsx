import AnimatedSection, { AnimatedElement } from "./AnimatedSection";

const eventTags = [
  "💍 Weddings", "🎂 Birthday Parties", "👯 Bachelorette Getaways", "💼 Corporate Retreats",
  "💕 Anniversaries", "👨‍👩‍👧 Family Reunions", "🎊 Kitty Parties", "🎓 Farewell Parties",
  "🌿 Weekend Getaways", "✨ Any Occasion",
];

const Events = () => (
  <AnimatedSection id="events" className="py-24 md:py-32 bg-resort-green-dark">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <AnimatedElement className="text-center mb-12">
        <p className="text-resort-gold text-xs uppercase tracking-[0.3em] mb-4 font-body">Events & Celebrations</p>
        <h2 className="font-heading text-4xl md:text-5xl text-resort-cream font-light mb-6">
          Whatever Your Occasion — We Make it Unforgettable
        </h2>
        <p className="text-resort-cream/70 font-body max-w-2xl mx-auto leading-relaxed">
          From intimate ceremonies to grand celebrations, SSG Ranikheth Retreat
          is your canvas. You imagine it, we bring it to life.
        </p>
      </AnimatedElement>

      {/* Tags */}
      <AnimatedElement>
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {eventTags.map((tag) => (
            <span
              key={tag}
              className="px-5 py-2.5 border border-resort-gold/40 text-resort-gold rounded-full text-sm font-body hover:bg-resort-gold/10 transition-colors duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </AnimatedElement>

      {/* Bottom section */}
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <AnimatedElement>
          <div className="text-center lg:text-left">
            <p className="font-heading text-3xl md:text-4xl text-resort-cream font-light leading-relaxed">
              <span className="text-resort-gold">1000+</span> Happy Guests · <span className="text-resort-gold">5★</span> Rated · Every Event <span className="text-resort-gold">Personalised</span>
            </p>
          </div>
        </AnimatedElement>

        <AnimatedElement>
          <div className="bg-resort-gold rounded-2xl p-8 md:p-10 text-center">
            <h3 className="font-heading text-2xl md:text-3xl text-resort-dark mb-3">
              Ready to Plan Your Event?
            </h3>
            <p className="text-resort-dark/80 font-body mb-6">
              Contact us today — we'll handle every detail.
            </p>
            <a
              href="#contact"
              className="inline-block px-8 py-3.5 bg-resort-dark text-resort-cream font-body font-medium uppercase text-sm tracking-wider rounded-sm hover:bg-resort-green-deep transition-all duration-300"
            >
              Reserve Your Date →
            </a>
            <p className="text-resort-dark/60 font-body text-sm mt-4">
              📞 9740926877 / 8768650009
            </p>
          </div>
        </AnimatedElement>
      </div>
    </div>
  </AnimatedSection>
);

export default Events;
