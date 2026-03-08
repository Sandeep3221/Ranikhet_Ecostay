import AnimatedSection, { AnimatedElement } from "./AnimatedSection";

const About = () => (
  <AnimatedSection id="about" className="py-24 md:py-32 bg-resort-dark">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Image */}
        <AnimatedElement>
          <div className="relative group">
            <img
              src="https://i.ibb.co/Ng5W88C1/Pic1.jpg"
              alt="SSG Ranikheth Retreat exterior view"
              className="w-full aspect-[3/4] object-cover rounded-2xl transition-all duration-500 group-hover:shadow-[0_0_40px_rgba(201,168,76,0.15)]"
              loading="lazy"
            />
          </div>
        </AnimatedElement>

        {/* Text */}
        <div>
          <AnimatedElement>
            <p className="text-resort-gold text-xs uppercase tracking-[0.3em] mb-4 font-body">Our Story</p>
          </AnimatedElement>
          <AnimatedElement>
            <h2 className="font-heading text-4xl md:text-5xl text-resort-cream font-light leading-tight mb-8">
              A Retreat That Feels Like Home, The Moment You Arrive
            </h2>
          </AnimatedElement>
          <AnimatedElement>
            <p className="text-resort-cream/70 font-body leading-relaxed text-base md:text-lg mb-6">
              Tucked away just a few lanes from the city's bustle, SSG Ranikheth Retreat is
              Kalimpong's most heartfelt escape. New in spirit but warm in soul — from the
              moment you arrive, Gunjan, Tripika, and Pradeep ensure every detail is taken care
              of, every meal is memorable, and every morning greets you with a view worth
              waking up for.
            </p>
          </AnimatedElement>
          <AnimatedElement>
            <p className="text-resort-cream/70 font-body leading-relaxed text-base md:text-lg mb-8">
              Whether you're here to celebrate, unwind, or simply breathe — this is your place.
            </p>
          </AnimatedElement>
          <AnimatedElement>
            <div className="w-24 h-px bg-resort-gold/60" />
          </AnimatedElement>
        </div>
      </div>
    </div>
  </AnimatedSection>
);

export default About;
