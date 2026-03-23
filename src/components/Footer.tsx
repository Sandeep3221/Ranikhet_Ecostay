import { Instagram } from "lucide-react";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Stay", href: "#stay" },
  { label: "Dining", href: "#dining" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => (
  <footer className="bg-resort-green-footer py-16">
    <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
      <img
        src="https://i.ibb.co/dszCJxkv/logo.jpg"
        alt="SSG Ranikheth Retreat"
        className="h-14 w-auto mx-auto rounded mb-6"
      />
      <p className="text-resort-cream/70 font-body text-lg mb-8">
        Stay. Swim. Dine. Celebrate. 🌿✨
      </p>

      <div className="flex flex-wrap justify-center gap-6 mb-8">
        {footerLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-resort-cream/50 hover:text-resort-gold font-body text-sm uppercase tracking-wider transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>

      <a
        href="https://instagram.com/ssg_ranikhet_retreatz"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-resort-cream/50 hover:text-resort-gold transition-colors mb-6"
      >
        <Instagram size={20} />
        <span className="font-body text-sm">@ssg_ranikhet_retreatz</span>
      </a>

      <p className="text-resort-cream/40 font-body text-sm mb-2">
        📞 9740926877 / 7894561230
      </p>
      <p className="text-resort-cream/40 font-body text-xs mb-8">
        H.L. Dixit Road, Gokuley Kalimpong, West Bengal 734301
      </p>

      <div className="w-full h-px bg-resort-gold/20 mb-8" />

      <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
        <p className="text-resort-cream/30 font-body text-xs">
          © 2026 SSG Ranikheth Retreat. All rights reserved.
        </p>
        <p className="text-resort-cream/30 font-body text-xs">
          Built with ❤️ By Sandeep Adhikari
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
