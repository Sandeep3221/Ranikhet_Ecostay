import { useState } from "react";
import emailjs from "@emailjs/browser";
import { MapPin, Phone, Instagram } from "lucide-react";
import AnimatedSection, { AnimatedElement } from "./AnimatedSection";

const visitTypes = [
  "Room Booking", "Wedding", "Birthday", "Bachelorette",
  "Corporate", "Anniversary", "Other",
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    visitType: "",
    date: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        "service_7apuzc8",
        "template_nniimfx",
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          visit_type: formData.visitType,
          date: formData.date,
          message: formData.message,
        },
        "Js6e5NR8W77Kdf_Nb"
      );
      setStatus("success");
      setFormData({ name: "", phone: "", email: "", visitType: "", date: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const inputClass =
    "w-full bg-resort-green-deep border border-resort-gold/10 rounded-lg px-4 py-3.5 text-resort-cream font-body text-sm placeholder:text-resort-cream/30 focus:outline-none focus:border-resort-gold/40 transition-colors";

  return (
    <AnimatedSection id="contact" className="py-24 md:py-32 bg-resort-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">

          {/* Left — Info */}
          <div>
            <AnimatedElement>
              <p className="text-resort-gold text-xs uppercase tracking-[0.3em] mb-4 font-body">
                Get in Touch
              </p>
            </AnimatedElement>
            <AnimatedElement>
              <h2 className="font-heading text-4xl md:text-5xl text-resort-cream font-light mb-6">
                Plan Your Perfect Stay
              </h2>
            </AnimatedElement>
            <AnimatedElement>
              <p className="text-resort-cream/70 font-body leading-relaxed mb-10">
                Whether you're booking a room, planning an event, or simply want to know
                more — we're just a call away.
              </p>
            </AnimatedElement>

            <div className="space-y-6">
              <AnimatedElement>
                <div className="flex items-start gap-4">
                  <Phone size={20} className="text-resort-gold mt-1 flex-shrink-0" />
                  <p className="text-resort-cream font-body">9740926877 / 8768650009</p>
                </div>
              </AnimatedElement>
              <AnimatedElement>
                <div className="flex items-start gap-4">
                  <MapPin size={20} className="text-resort-gold mt-1 flex-shrink-0" />
                  <p className="text-resort-cream/70 font-body text-sm">
                    H.L. Dixit Road, Gokulay, Lower Bongbusty, Kalimpong, West Bengal 734301
                  </p>
                </div>
              </AnimatedElement>
              <AnimatedElement>
                <div className="flex items-start gap-4">
                  <Instagram size={20} className="text-resort-gold mt-1 flex-shrink-0" />
                  <a
                    href="https://instagram.com/ssg_ranikhet_retreatz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-resort-cream/70 hover:text-resort-gold font-body text-sm transition-colors"
                  >
                    @ssg_ranikhet_retreatz
                  </a>
                </div>
              </AnimatedElement>
            </div>
          </div>

          {/* Right — Form */}
          <AnimatedElement>
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                placeholder="Full Name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={inputClass}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={inputClass}
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={inputClass}
              />
              <select
                value={formData.visitType}
                onChange={(e) => setFormData({ ...formData, visitType: e.target.value })}
                className={inputClass}
              >
                <option value="">Type of Visit</option>
                {visitTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className={inputClass}
              />
              <textarea
                placeholder="Message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={inputClass + " resize-none"}
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-4 bg-resort-gold text-resort-dark font-body font-semibold uppercase text-sm tracking-wider rounded-lg hover:bg-resort-gold-light transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "sending" ? "Sending..." : "Send Enquiry →"}
              </button>

              {status === "success" && (
                <p className="text-center text-green-400 font-body text-sm mt-2">
                  ✓ Message sent! We'll reach out to you shortly 🌿
                </p>
              )}
              {status === "error" && (
                <p className="text-center text-red-400 font-body text-sm mt-2">
                  ✕ Something went wrong. Please try calling us directly.
                </p>
              )}
            </form>
          </AnimatedElement>

        </div>
      </div>
    </AnimatedSection>
  );
};

export default Contact;