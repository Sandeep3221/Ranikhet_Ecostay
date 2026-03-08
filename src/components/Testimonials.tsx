import { Star } from "lucide-react";
import AnimatedSection, { AnimatedElement } from "./AnimatedSection";

const testimonials = [
  {
    text: "If you're in Kalimpong, this is where you need to be. The hospitality, the food, the views from our room — nothing compares to this experience. Gunjan, Tripika and Pradeep made us feel at home from the very first moment. Forever grateful.",
    name: "Ishani Chakrabarti",
    note: "Verified Guest",
  },
  {
    text: "We celebrated my sister's bachelorette here and it was beyond perfect. The pool area was gorgeous, the bonfire at night was magical, and the team went above and beyond for every little detail. Already planning our next trip back!",
    name: "Priya Agarwal",
    note: "Kolkata",
  },
  {
    text: "Pradeep's food recommendations alone are worth the visit — but pair that with waking up to those Kalimpong valley views and you have the perfect getaway. Warm, immaculate, and absolutely unforgettable.",
    name: "Rohan Mehta",
    note: "Siliguri",
  },
];

const Testimonials = () => (
  <AnimatedSection className="py-24 md:py-32 bg-resort-cream">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <AnimatedElement className="text-center mb-16">
        <p className="text-resort-gold text-xs uppercase tracking-[0.3em] mb-4 font-body">Guest Stories</p>
        <h2 className="font-heading text-4xl md:text-5xl text-resort-text font-light">
          Words From Our Guests
        </h2>
      </AnimatedElement>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <AnimatedElement key={t.name}>
            <div className="bg-white rounded-2xl p-8 shadow-sm border-t-4 border-resort-gold h-full flex flex-col">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-resort-gold text-resort-gold" />
                ))}
              </div>
              <p className="text-resort-text/80 font-body leading-relaxed text-sm flex-1 mb-6">
                "{t.text}"
              </p>
              <div>
                <p className="font-body font-semibold text-resort-text text-sm">— {t.name}</p>
                <p className="text-resort-text/50 font-body text-xs">{t.note}</p>
              </div>
            </div>
          </AnimatedElement>
        ))}
      </div>
    </div>
  </AnimatedSection>
);

export default Testimonials;
