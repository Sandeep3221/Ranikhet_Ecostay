import { motion, Variants, useScroll, useTransform } from "framer-motion";
import { useMemo } from "react";

const heroFadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] },
  }),
};

const Hero = () => {

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 500], [0, 120]);

  const particles = useMemo(
    () =>
      Array.from({ length: 35 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 2.5 + 1,
        duration: Math.random() * 10 + 12,
        delay: Math.random() * 14,
        drift: (Math.random() - 0.5) * 50,
      })),
    []
  );

  return (
    <>
      <style>{`

@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Inter:wght@300;400&display=swap');

.hero-root{
position:relative;
width:100%;
min-height:100svh;
overflow:hidden;
display:flex;
flex-direction:column;
align-items:center;
justify-content:center;
}

/* BACKGROUND IMAGE */

.hero-bg{
position:absolute;
inset:0;
z-index:0;
}

.hero-bg img{
width:100%;
height:100%;
object-fit:cover;
filter:contrast(1.05) brightness(.75);
}

.hero-bg::after{
content:'';
position:absolute;
inset:0;
background:rgba(3,8,3,.72);
}

/* DOT GRID */

.hero-dots{
position:absolute;
inset:0;
background-image:radial-gradient(circle,rgba(201,168,76,.09) 1px,transparent 1px);
background-size:30px 30px;
z-index:1;
}

/* CONTENT */

.hero-content{
position:relative;
z-index:4;
display:flex;
flex-direction:column;
align-items:center;
text-align:center;
padding:clamp(6rem,10vw,8rem) clamp(1.5rem,6vw,4rem);
max-width:900px;
}

/* LOCATION PILL */

.eyebrow-pill{
display:inline-flex;
align-items:center;
gap:.5rem;
padding:.55rem 1.4rem;
border-radius:999px;
border:1px solid rgba(201,168,76,.35);
background:rgba(201,168,76,.08);
backdrop-filter:blur(10px);
margin-bottom:1.8rem;
}

.eyebrow-dot{
width:5px;
height:5px;
border-radius:50%;
background:#c9a84c;
opacity:.6;
}

.eyebrow-text{
font-family:'Inter',sans-serif;
font-size:.72rem;
letter-spacing:.3em;
text-transform:uppercase;
color:#c9a84c;
white-space:nowrap;
}

/* HEADINGS */

.hl-white{
font-family:'Playfair Display',serif;
font-size:clamp(3rem,8vw,6.5rem);
line-height:1.05;
color:#f5f0e8;
letter-spacing:-.01em;
font-weight:500;
}

.hl-gold{
font-family:'Playfair Display',serif;
font-size:clamp(3rem,8vw,6.5rem);
line-height:1.05;
letter-spacing:-.01em;
font-weight:500;

background:linear-gradient(
120deg,
#c9a84c 0%,
#f0dc9a 45%,
#fff5c9 50%,
#f0dc9a 55%,
#a07830 100%
);

-webkit-background-clip:text;
-webkit-text-fill-color:transparent;

margin-bottom:1.6rem;
}

/* TAGLINE */

.hero-tagline{
font-family:'Inter',sans-serif;
font-size:clamp(.9rem,2vw,1rem);
font-weight:300;
color:rgba(245,240,232,.65);
letter-spacing:.18em;
max-width:620px;
margin-bottom:2.8rem;
}

/* BUTTONS */

.btn-row{
display:flex;
flex-wrap:wrap;
gap:1rem;
justify-content:center;
}

.btn-filled{
padding:1rem 2.2rem;
background:#c9a84c;
color:#080d08;
font-family:'Inter',sans-serif;
font-size:.65rem;
letter-spacing:.24em;
text-transform:uppercase;
border-radius:999px;
border:none;
transition:.3s;
}

.btn-filled:hover{
background:#f0dc9a;
transform:translateY(-3px);
box-shadow:0 8px 30px rgba(201,168,76,.35);
}

.btn-outlined{
padding:1rem 2.2rem;
background:rgba(255,255,255,.04);
border:1px solid rgba(255,255,255,.25);
color:rgba(245,240,232,.8);
font-family:'Inter',sans-serif;
font-size:.65rem;
letter-spacing:.24em;
text-transform:uppercase;
border-radius:999px;
backdrop-filter:blur(8px);
transition:.3s;
}

.btn-outlined:hover{
border-color:#c9a84c;
color:#c9a84c;
}

/* SCROLL INDICATOR */

.scroll-indicator{
position:absolute;
bottom:110px;
left:50%;
transform:translateX(-50%);
z-index:4;
opacity:.7;
}

.mouse{
width:22px;
height:36px;
border:1px solid rgba(255,255,255,.4);
border-radius:20px;
display:flex;
justify-content:center;
padding-top:6px;
}

.wheel{
width:3px;
height:6px;
background:#c9a84c;
border-radius:2px;
animation:scrollWheel 1.8s infinite;
}

@keyframes scrollWheel{
0%{opacity:0; transform:translateY(0)}
40%{opacity:1}
80%{opacity:0; transform:translateY(10px)}
100%{opacity:0}
}

/* STATS BAR */

.stats-bar{
position:absolute;
bottom:0;
left:0;
right:0;
z-index:4;
display:flex;
justify-content:center;
align-items:center;
gap:40px;
padding:1.4rem clamp(1.5rem,6vw,5rem);
background:rgba(5,10,5,.45);
backdrop-filter:blur(18px) saturate(160%);
border-top:1px solid rgba(201,168,76,.18);
}

.stat-item{
text-align:center;
}

.stat-n{
font-family:'Playfair Display',serif;
font-size:clamp(1.3rem,3vw,1.9rem);
color:#c9a84c;
display:block;
}

.stat-l{
font-family:'Inter',sans-serif;
font-size:.6rem;
letter-spacing:.24em;
text-transform:uppercase;
color:rgba(245,240,232,.4);
display:block;
}

.stat-sep{
width:1px;
height:32px;
background:rgba(201,168,76,.15);
}

/* MOBILE */

@media(max-width:640px){

.hero-content{
padding-top:5rem;
}

.hl-white,
.hl-gold{
font-size:clamp(2.6rem,10vw,4rem);
}

.scroll-indicator{
bottom:95px;
}

.stats-bar{
gap:0;
justify-content:space-around;
padding:14px 10px;
}

.stat-sep{
display:none;
}

.stat-n{
font-size:1.2rem;
}

.stat-l{
font-size:.55rem;
letter-spacing:.18em;
}

}

`}</style>

      <div className="hero-root">

        <motion.div className="hero-bg" style={{ y: bgY }}>
          <img
            src="https://i.ibb.co/Ng5W88C1/Pic1.jpg"
            alt="SSG Ranikheth Retreat"
          />
        </motion.div>

        <div className="hero-dots" />

        {particles.map((p) => (
          <motion.div
            key={p.id}
            style={{
              position: "absolute",
              left: `${p.left}%`,
              bottom: "-4%",
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: "#c9a84c",
              boxShadow: `0 0 ${p.size * 4}px ${p.size}px rgba(201,168,76,0.3)`,
              zIndex: 3,
            }}
            animate={{
              y: [0, -900],
              x: [0, p.drift],
              opacity: [0, 0.5, 0.3, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        <motion.div className="hero-content" initial="hidden" animate="visible">

          <motion.div className="eyebrow-pill" custom={0} variants={heroFadeUp}>
            <div className="eyebrow-dot" />
            <span className="eyebrow-text">Kalimpong, West Bengal</span>
            <div className="eyebrow-dot" />
          </motion.div>

          <motion.div custom={1} variants={heroFadeUp}>
            <span className="hl-white">SSG </span>
            <span className="hl-gold">Ranikheth Ecostay</span>
          </motion.div>

          <motion.p className="hero-tagline" custom={2} variants={heroFadeUp}>
            Where the hills of Kalimpong meet warmth, celebration,
            and memories worth keeping.
          </motion.p>

          <motion.div className="btn-row" custom={3} variants={heroFadeUp}>
            <a href="#contact" className="btn-filled">Reserve Your Stay</a>
            <a href="#about" className="btn-outlined">Explore</a>
          </motion.div>

        </motion.div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          <div className="mouse">
            <div className="wheel" />
          </div>
        </motion.div>

        <motion.div
          className="stats-bar"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >

          <div className="stat-item">
            <span className="stat-n">1000+</span>
            <span className="stat-l">Happy Guests</span>
          </div>

          <div className="stat-sep"/>

          <div className="stat-item">
            <span className="stat-n">5★</span>
            <span className="stat-l">Google Rated</span>
          </div>

          <div className="stat-sep"/>

          <div className="stat-item">
            <span className="stat-n">∞</span>
            <span className="stat-l">Memories Made</span>
          </div>

        </motion.div>

      </div>
    </>
  );
};

export default Hero;