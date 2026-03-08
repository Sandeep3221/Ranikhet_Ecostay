import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import AnimatedSection, { AnimatedElement } from "./AnimatedSection";

const images = [
  "https://i.ibb.co/CpsJQKtw/pic6.jpg",
  "https://i.ibb.co/kgnQx9jv/pic7.jpg",
  "https://i.ibb.co/xqFpQpyh/pic8.jpg",
  "https://i.ibb.co/zTTJHZhJ/pic9.jpg",
  "https://i.ibb.co/WRtDgkL/pic10.jpg",
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <>
      <style>{`
        .gallery-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr 1fr;
          grid-template-rows: 320px 280px;
          gap: 6px;
        }
        .g1 { grid-column: 1; grid-row: 1 / 3; }
        .g2 { grid-column: 2; grid-row: 1; }
        .g3 { grid-column: 3; grid-row: 1; }
        .g4 { grid-column: 2; grid-row: 2; }
        .g5 { grid-column: 3; grid-row: 2; }

        .g-item {
          position: relative;
          overflow: hidden;
          border-radius: 14px;
          cursor: pointer;
        }
        .g-item img {
          width: 100%; height: 100%;
          object-fit: cover; display: block;
          transition: transform 0.7s ease;
        }
        .g-item:hover img { transform: scale(1.06); }
        .g-overlay {
          position: absolute; inset: 0;
          background: rgba(4,10,4,0);
          transition: background 0.4s ease;
          display: flex; align-items: center; justify-content: center;
        }
        .g-item:hover .g-overlay { background: rgba(4,10,4,0.45); }
        .g-overlay span {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem; color: #c9a84c;
          letter-spacing: 0.2em; text-transform: uppercase;
          opacity: 0; transition: opacity 0.4s ease;
        }
        .g-item:hover .g-overlay span { opacity: 1; }

        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: 1fr 1fr;
            grid-template-rows: 220px 180px 220px;
            gap: 5px;
          }
          .g1 { grid-column: 1 / 3; grid-row: 1; }
          .g2 { grid-column: 1; grid-row: 2; }
          .g3 { grid-column: 2; grid-row: 2; }
          .g4 { grid-column: 1; grid-row: 3; }
          .g5 { grid-column: 2; grid-row: 3; }
          .g-item { border-radius: 10px; }
        }
      `}</style>

      <AnimatedSection id="gallery" className="py-24 md:py-32 bg-resort-dark">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <AnimatedElement className="text-center mb-12">
            <p className="text-resort-gold text-xs uppercase tracking-[0.3em] mb-4 font-body">Gallery</p>
            <h2 className="font-heading text-4xl md:text-5xl text-resort-cream font-light">
              A Glimpse of Your Next Escape
            </h2>
          </AnimatedElement>

          <div className="gallery-grid">
            {images.map((src, i) => (
              <motion.div
                key={src}
                className={`g-item g${i + 1}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                onClick={() => setLightbox(src)}
              >
                <img src={src} alt={`SSG Ranikheth Retreat gallery ${i + 1}`} loading="lazy" />
                <div className="g-overlay"><span>View</span></div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-resort-dark/95 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-resort-cream hover:text-resort-gold transition-colors"
            aria-label="Close"
          >
            <X size={32} />
          </button>
          <img
            src={lightbox}
            alt="Gallery fullscreen"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
        </div>
      )}
    </>
  );
};

export default Gallery;