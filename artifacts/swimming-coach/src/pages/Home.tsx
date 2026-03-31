import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useInView,
} from "framer-motion";
import { FaInstagram, FaWhatsapp, FaPhone, FaBars, FaXmark } from "react-icons/fa6";

/* ═══════════════════════════════════════════════════════
   DESIGN TOKENS
   Dark:  #07090F  |  Light: #F3F1EC  |  Blue: #1347FF
═══════════════════════════════════════════════════════ */
const D = "#07090F";   // dark
const L = "#F3F1EC";   // light/cream
const B = "#1347FF";   // blue accent

/* ── Easing ── */
const EASE = [0.22, 1, 0.36, 1] as const;

/* ── Clip-path reveal animation ── */
const clipReveal = {
  hidden: { clipPath: "inset(0 100% 0 0)", opacity: 1 },
  visible: (delay = 0) => ({
    clipPath: "inset(0 0% 0 0)",
    opacity: 1,
    transition: { duration: 1.0, delay, ease: EASE },
  }),
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.75, delay, ease: EASE },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ── Marquee data ── */
const MARQUEE = [
  "Birebir Eğitim", "Sertifikalı Antrenör", "Kendi Havuzunuzda",
  "Güvenli Öğrenme", "Çocuklar & Yetişkinler", "Beykoz · Kavacık · Üsküdar · Ümraniye",
  "2. Kademe Antrenörü", "Kişiye Özel Program",
];

function Marquee({ bg, fg }: { bg: string; fg: string }) {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="overflow-hidden py-3.5" style={{ background: bg }}>
      <div className="marquee-track select-none">
        {items.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-3 mx-5 text-[11px] font-semibold tracking-[0.15em] uppercase whitespace-nowrap" style={{ color: fg, opacity: 0.7 }}>
            <span className="w-1 h-1 rounded-full" style={{ background: fg, opacity: 0.4 }} />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Section label ── */
function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="h-px w-6" style={{ background: light ? "rgba(243,241,236,0.6)" : "rgba(7,9,15,0.4)" }} />
      <span className="text-[10px] font-bold tracking-[0.22em] uppercase" style={{ color: light ? "rgba(243,241,236,0.75)" : "rgba(7,9,15,0.6)" }}>
        {children}
      </span>
    </div>
  );
}

/* ── Reveal text ── */
function RevealText({ children, className, style, delay = 0 }: { children: React.ReactNode; className?: string; style?: React.CSSProperties; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0, margin: "0px" }}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────── YouTube lite embed ─────────────── */
function YTEmbed({ id, delay }: { id: string; delay: number }) {
  const [active, setActive] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className="aspect-video rounded-2xl overflow-hidden relative cursor-pointer group"
      style={{ background: "#000" }}
      onClick={() => setActive(true)}
    >
      {active ? (
        <iframe
          width="100%" height="100%"
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
          title="Yüzme dersi videosu"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full absolute inset-0"
        />
      ) : (
        <>
          <img
            src={`https://img.youtube.com/vi/${id}/maxresdefault.jpg`}
            alt="Video önizleme"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 60%)" }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.95 }}
              className="w-16 h-16 rounded-full flex items-center justify-center shadow-2xl"
              style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(6px)" }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M8 5.14v14l11-7-11-7z" fill="#07090F" />
              </svg>
            </motion.div>
          </div>
        </>
      )}
    </motion.div>
  );
}

/* ─────────────── Main ─────────────── */
export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const heroImgY = useTransform(scrollY, [0, 700], [0, 100]);

  useEffect(() => {
    const fn = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const navLinks = [
    { name: "Hizmetler", href: "#hizmetler" },
    { name: "Hakkımda", href: "#hakkimda" },
    { name: "Sertifikalar", href: "#sertifikalar" },
    { name: "Videolar", href: "#videolar" },
    { name: "Bölgeler", href: "#bolge" },
    { name: "İletişim", href: "#iletisim" },
  ];

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden font-sans" style={{ background: L }}>

      {/* ══════════════════════════════════════════
          NAVBAR
      ══════════════════════════════════════════ */}
      <header
        style={{
          background: isScrolled || mobileOpen ? "rgba(243,241,236,0.94)" : "transparent",
          backdropFilter: isScrolled || mobileOpen ? "blur(20px)" : "none",
          borderBottom: isScrolled || mobileOpen ? "1px solid rgba(7,9,15,0.08)" : "none",
        }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#" className="flex flex-col items-start relative">
            <img
              src={isScrolled || mobileOpen ? "/logo-light.png" : "/logo-dark.png"}
              alt="Atilla Kartal — Yüzme Antrenörü"
              className="h-20 md:h-24 w-auto transition-all duration-500"
            />
            {/* Sea wave effect below logo — 3 filled layers */}
            <div
              className="absolute left-0 right-0 overflow-hidden pointer-events-none select-none"
              style={{
                bottom: -4,
                height: 14,
                opacity: isScrolled || mobileOpen ? 0 : 1,
                transition: "opacity 0.5s ease",
              }}
            >
              {/* Layer 1 — deepest / slowest / lightest (background swell)
                  Endpoints at x=0,100,200,300,400 all y=16 → perfect 100-unit period → seamless */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 24" preserveAspectRatio="none"
                className="wave-1"
                style={{ width: "200%", height: "100%", display: "block", position: "absolute", top: 0, left: 0 }}
              >
                <path
                  d="M0,16 C25,7 75,7 100,16 C125,7 175,7 200,16 C225,7 275,7 300,16 C325,7 375,7 400,16 L400,24 L0,24 Z"
                  fill="rgba(19,71,255,0.18)"
                />
              </svg>
              {/* Layer 2 — mid speed, more pronounced crests
                  Endpoints at x=0,100,200,300,400 all y=14 */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 24" preserveAspectRatio="none"
                className="wave-2"
                style={{ width: "200%", height: "100%", display: "block", position: "absolute", top: 0, left: 0 }}
              >
                <path
                  d="M0,14 C20,3 80,3 100,14 C120,3 180,3 200,14 C220,3 280,3 300,14 C320,3 380,3 400,14 L400,24 L0,24 Z"
                  fill="rgba(19,71,255,0.30)"
                />
              </svg>
              {/* Layer 3 — front / fastest / sharpest crests (Stokes-like profile)
                  Endpoints at x=0,100,200,300,400 all y=13 */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 24" preserveAspectRatio="none"
                className="wave-3"
                style={{ width: "200%", height: "100%", display: "block", position: "absolute", top: 0, left: 0 }}
              >
                <path
                  d="M0,13 C18,2 35,2 50,13 C65,22 82,22 100,13 C118,2 135,2 150,13 C165,22 182,22 200,13 C218,2 235,2 250,13 C265,22 282,22 300,13 C318,2 335,2 350,13 C365,22 382,22 400,13 L400,24 L0,24 Z"
                  fill="rgba(56,136,255,0.52)"
                />
              </svg>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map((l) => (
              <a
                key={l.name}
                href={l.href}
                className="nav-link px-3.5 py-2 text-[12.5px] font-medium transition-colors"
                style={{ color: isScrolled ? "rgba(7,9,15,0.6)" : "rgba(255,255,255,0.6)" }}
              >
                {l.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {/* Phone pill */}
            <a
              href="tel:+905360684172"
              className="flex items-center gap-2 text-[12px] font-semibold px-3.5 py-2 rounded-full transition-all"
              style={{
                color: isScrolled ? `${D}CC` : "rgba(255,255,255,0.92)",
                background: isScrolled ? `${D}0A` : "rgba(255,255,255,0.10)",
                border: isScrolled ? `1px solid ${D}18` : "1px solid rgba(255,255,255,0.18)",
              }}
            >
              <FaPhone size={10} />
              <span>0 536 068 41 72</span>
            </a>

            {/* Ders Al — gradient glow button */}
            <motion.a
              href="https://wa.me/905360684172"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="relative flex items-center gap-2 text-[13px] font-bold px-5 py-2 rounded-full text-white overflow-hidden"
              style={{
                background: `linear-gradient(135deg, #2563ff 0%, ${B} 50%, #5b8cff 100%)`,
                boxShadow: `0 0 0 1px ${B}60, 0 4px 20px ${B}50`,
              }}
            >
              {/* inner glow shimmer */}
              <span className="absolute inset-0 rounded-full opacity-0 hover:opacity-100 transition-opacity"
                style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)" }} />
              <FaWhatsapp size={13} />
              <span>Ders Al</span>
            </motion.a>
          </div>

          <button
            className={`md:hidden p-2 z-[60] relative transition-colors`}
            style={{ color: isScrolled || mobileOpen ? D : "white" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menüyü aç/kapat"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen
                ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}><FaXmark size={20} /></motion.span>
                : <motion.span key="b" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}><FaBars size={20} /></motion.span>
              }
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="fixed inset-0 z-[45] flex flex-col pt-24 pb-12 px-8"
            style={{ background: L }}
          >
            <nav className="flex flex-col gap-0 mt-4">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.name}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.5, ease: EASE }}
                  className="text-3xl font-bold py-3.5 border-b border-black/8 hover:opacity-60 transition-opacity"
                  style={{ color: D }}
                >
                  {l.name}
                </motion.a>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.5 }} className="flex flex-col gap-3 mt-auto">
              <a href="tel:+905360684172" className="flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl border" style={{ color: B, borderColor: `${B}30` }}>
                <FaPhone size={14} /> 0 536 068 41 72
              </a>
              <a href="https://wa.me/905360684172" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl text-white" style={{ background: "#25D366" }}>
                <FaWhatsapp size={16} /> WhatsApp'tan Yazın
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">

        {/* ══════════════════════════════════════════
            HERO — Sinematik karanlık
        ══════════════════════════════════════════ */}
        <section className="relative min-h-screen flex flex-col overflow-hidden" style={{ background: D }}>

          {/* photo */}
          <motion.div
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: EASE }}
            style={{ y: heroImgY }}
            className="absolute right-0 top-0 bottom-0 w-full lg:w-[56%] pointer-events-none"
          >
            <img src="/ati1.jpeg" alt="Atilla Kartal" className="w-full h-full object-cover object-center" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(to right, ${D} 0%, ${D}88 30%, transparent 65%)` }} />
            <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${D} 0%, transparent 35%)` }} />
          </motion.div>

          {/* Background huge text */}
          <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none hidden lg:block">
            <div className="text-[14vw] font-black tracking-tighter opacity-[0.03] text-white leading-none whitespace-nowrap px-6 -mb-6">
              ATILLA
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col justify-center min-h-screen py-28">
            <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-2xl">

              <motion.div variants={fadeUp} custom={0} className="flex items-center gap-3 mb-10">
                <div className="w-5 h-px" style={{ background: B }} />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: "rgba(255,255,255,0.78)" }}>
                  İstanbul Anadolu Yakası · Özel Yüzme
                </span>
              </motion.div>

              {/* 3-line stacked headline */}
              <div className="mb-12 space-y-1">
                {[
                  { text: "Korkuyu", cls: "font-black text-white", style: {}, gradient: false },
                  { text: "bırak,", cls: "font-black", style: {
                    background: `linear-gradient(135deg, #4d8fff 0%, ${B} 50%, #6fa8ff 100%)`,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                    paddingBottom: "0.06em",
                  }, gradient: true },
                  { text: "suya gir.", cls: "font-black text-white", style: { paddingBottom: "0.12em" }, gradient: false },
                ].map((line, i) => (
                  <div key={i} className="overflow-hidden" style={{ paddingBottom: i === 2 ? "8px" : "0" }}>
                    <motion.div
                      initial={{ y: "115%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.85, delay: 0.1 + i * 0.14, ease: EASE }}
                      className={`text-[clamp(3rem,8.5vw,7rem)] leading-[0.95] tracking-tighter ${line.cls}`}
                      style={line.style}
                    >
                      {line.gradient ? (
                        <motion.span
                          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                          style={{
                            background: `linear-gradient(90deg, #4d8fff, ${B}, #6fa8ff, ${B}, #4d8fff)`,
                            backgroundSize: "300% 100%",
                            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                            display: "inline-block",
                          }}
                        >{line.text}</motion.span>
                      ) : line.text}
                    </motion.div>
                  </div>
                ))}
              </div>

              <motion.div variants={fadeUp} custom={0.42} className="flex flex-col sm:flex-row gap-3">
                <motion.a
                  href="https://wa.me/905360684172"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center justify-center gap-2.5 font-bold text-sm px-8 py-4 rounded-full shadow-2xl transition-all"
                  style={{ background: "white", color: D }}
                >
                  <FaWhatsapp size={15} style={{ color: "#25D366" }} /> Ders Planı Oluştur
                </motion.a>
                <motion.a
                  href="#hakkimda"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center justify-center gap-2 font-semibold text-sm px-8 py-4 rounded-full transition-all"
                  style={{ border: "1px solid rgba(255,255,255,0.4)", color: "rgba(255,255,255,0.92)" }}
                >
                  Hakkımda
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Scroll cue */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="absolute bottom-10 right-6 hidden md:flex flex-col items-center gap-2"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-px h-12 rounded-full"
                style={{ background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.25))" }}
              />
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            MARQUEE
        ══════════════════════════════════════════ */}
        <Marquee bg={D} fg={L} />

        {/* ══════════════════════════════════════════
            HIZMETLER — Editorial list
        ══════════════════════════════════════════ */}
        <section id="hizmetler" className="py-16" style={{ background: L }}>
          <div className="max-w-7xl mx-auto px-6">

            <div className="mb-10">
              <Label>Hizmetler</Label>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
                <RevealText className="text-[clamp(2rem,4.5vw,3.5rem)] font-black tracking-tight leading-[1.05]" style={{ color: D }}>
                  Kim İçin Uygun?
                </RevealText>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0 }}
                  transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
                  className="text-base font-medium md:pb-1 max-w-xs"
                  style={{ color: `${D}BB` }}
                >
                  Her yaştan, her seviyeden — size özel bir program.
                </motion.p>
              </div>
            </div>

            {/* Services cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-2">
              {[
                {
                  n: "01",
                  tag: "4 – 14 Yaş",
                  title: "Çocuklar",
                  desc: "Su korkusunu aşmak ve temel teknikleri güvenle öğrenmek isteyen çocuklar için oyun tabanlı, ilgi çekici ders planları.",
                  highlights: ["Su Alışkanlığı", "Nefes Tekniği", "Güvenli Giriş"],
                },
                {
                  n: "02",
                  tag: "Her Seviye",
                  title: "Yetişkinler",
                  desc: "Sıfırdan başlamak ya da tekniğini geliştirmek isteyen yetişkinler için kendi temponuzda, rahat bir ortamda özel program.",
                  highlights: ["Sıfırdan Başla", "Teknik Geliştir", "Esnek Program"],
                },
                {
                  n: "03",
                  tag: "Teknik Odak",
                  title: "İleri Seviye",
                  desc: "Solunum döngüsünü ve vuruş verimini optimize etmek isteyen yüzücüler için analiz odaklı seans tasarımı.",
                  highlights: ["Hareket Analizi", "Vuruş Verimi", "Hız Programı"],
                },
              ].map((s, i) => (
                <motion.a
                  key={s.n}
                  href="https://wa.me/905360684172"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
                  whileHover="hover"
                  className="group relative flex flex-col p-7 rounded-2xl overflow-hidden cursor-pointer"
                  style={{ background: "white", border: `1.5px solid ${D}0D` }}
                >
                  {/* Left accent bar — always visible on cards 1 & 3, hover-only on card 2 */}
                  <motion.div
                    className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl origin-top"
                    variants={i === 1 ? { hover: { scaleY: 1, opacity: 1 } } : undefined}
                    initial={{ scaleY: i === 1 ? 0.3 : 1, opacity: i === 1 ? 0 : 1 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    style={{ background: `linear-gradient(to bottom, ${B}, #4d8fff)` }}
                  />
                  {/* Top row */}
                  <div className="flex items-start mb-5">
                    <div>
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase mb-1.5 block" style={{ color: `${D}50` }}>{s.n}</span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: `${B}10`, color: B }}>{s.tag}</span>
                    </div>
                  </div>
                  {/* Title */}
                  <h3 className="text-2xl font-black tracking-tight mb-2 transition-colors" style={{ color: D }}>{s.title}</h3>
                  {/* Desc */}
                  <p className="text-sm leading-relaxed mb-5 flex-grow" style={{ color: `${D}99` }}>{s.desc}</p>
                  {/* Highlights */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {s.highlights.map((h) => (
                      <span key={h} className="text-[11px] font-medium px-2.5 py-1 rounded-lg" style={{ background: `${D}07`, color: `${D}BB` }}>{h}</span>
                    ))}
                  </div>
                  {/* CTA row */}
                  <div className="flex items-center justify-between border-t pt-4" style={{ borderColor: `${D}0D` }}>
                    <span className="text-xs font-semibold" style={{ color: `${D}50` }}>WhatsApp ile bilgi al</span>
                    <motion.span
                      variants={{ hover: { x: 4 } }}
                      transition={{ duration: 0.2 }}
                      className="text-sm font-bold"
                      style={{ color: B }}
                    >→</motion.span>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Lesson flow — premium timeline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: EASE }}
              className="mt-16 rounded-3xl relative overflow-hidden"
              style={{ background: D, border: "1px solid rgba(255,255,255,0.06)" }}
            >
              {/* Top gradient accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(to right, ${B}, #4d8fff, transparent)` }} />

              <div className="p-10 md:p-12">
                <div className="flex items-center justify-between mb-10">
                  <div>
                    <Label light>Ders akışı</Label>
                    <h3 className="text-2xl font-black text-white">Bir Seans Nasıl İşler?</h3>
                  </div>
                  <span className="hidden md:block text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full" style={{ background: `${B}20`, color: B }}>
                    45 – 60 dk
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 relative">
                  {/* Connecting line (desktop only) */}
                  <div className="absolute top-5 left-[13%] right-[13%] h-px hidden md:block" style={{ background: `linear-gradient(to right, ${B}50, ${B}50)` }} />

                  {[
                    { n: "01", t: "Değerlendirme", d: "Seviye ve hedef belirleme." },
                    { n: "02", t: "Isınma", d: "Su alışkanlığı ve güvenli giriş." },
                    { n: "03", t: "Teknik Çalışması", d: "Hedefe özel egzersizler." },
                    { n: "04", t: "Geri Bildirim", d: "İlerleme ve sonraki plan." },
                  ].map((s, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.12, duration: 0.6, ease: EASE }}
                      className="flex flex-col items-center text-center md:px-4 relative z-10"
                    >
                      {/* Circle */}
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center mb-5 flex-shrink-0"
                        style={{ background: `${B}18`, border: `1.5px solid ${B}70` }}
                      >
                        <span className="text-[11px] font-black" style={{ color: B }}>{s.n}</span>
                      </div>
                      <h5 className="text-sm font-bold text-white mb-1.5">{s.t}</h5>
                      <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.48)" }}>{s.d}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            MARQUEE 2
        ══════════════════════════════════════════ */}
        <Marquee bg="#11181F" fg={L} />

        {/* ══════════════════════════════════════════
            HAKKIMDA — Full-bleed editorial
        ══════════════════════════════════════════ */}
        <section id="hakkimda" className="relative overflow-hidden" style={{ background: L }}>
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-[1fr_1.1fr] min-h-[75vh]">

              {/* Left text */}
              <div className="flex flex-col justify-center px-6 py-14 lg:py-20 lg:pr-16 order-2 lg:order-1">
                <Label>Hakkımda</Label>

                <div className="mb-5">
                  <RevealText className="text-[clamp(2.2rem,4vw,3.2rem)] font-black tracking-tight leading-[1.05]" style={{ color: D }}>
                    Suyu
                  </RevealText>
                  <div className="overflow-hidden">
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0 }}
                      transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
                      className="text-[clamp(2.2rem,4vw,3.2rem)] font-black italic tracking-tight leading-[1.05]"
                    >
                      <motion.span
                        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        style={{
                          background: `linear-gradient(90deg, ${B}, #6fa8ff, #38bdf8, ${B}, #4d8fff)`,
                          backgroundSize: "300% 100%",
                          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                          display: "inline-block",
                        }}
                      >
                        Hissetmek,
                      </motion.span>
                    </motion.div>
                  </div>
                  <RevealText delay={0.16} className="text-[clamp(2.2rem,4vw,3.2rem)] font-black tracking-tight leading-[1.05]" style={{ color: D }}>
                    Öğrenmenin yarısı.
                  </RevealText>
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.3, duration: 0.7, ease: EASE }}
                  className="text-sm leading-relaxed mb-4 max-w-sm"
                  style={{ color: `${D}AA` }}
                >
                  Ben Atilla Kartal. Yüzme benim için bir spor değil, suyla kurulan bir güven bağıdır.
                  Birebir eğitimde tüm dikkatim yalnızca size ya da çocuğunuzun üzerindedir.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.38, duration: 0.7, ease: EASE }}
                  className="text-sm leading-relaxed mb-8 max-w-sm"
                  style={{ color: `${D}AA` }}
                >
                  Toplu derslerin aksine, öğrenme süreciniz çok daha hızlı, güvenli ve keyifli ilerler.
                  Kendi hızınıza göre şekillenen bir program sunuyorum.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.46, duration: 0.6, ease: EASE }}
                  className="flex flex-wrap gap-2 mb-8"
                >
                  {["Kişiye Özel", "Esnek Saat", "Kendi Havuzunuz", "Anında Geri Bildirim"].map((t) => (
                    <span key={t} className="text-[11px] font-semibold px-3 py-1.5 rounded-full" style={{ background: `${B}0F`, color: B }}>
                      {t}
                    </span>
                  ))}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.54, duration: 0.6 }}
                  className="flex items-center gap-4"
                >
                  <a href="https://www.instagram.com/yuzmeatihoca" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-60"
                    style={{ color: `${D}60` }}
                  >
                    <FaInstagram size={15} /> @yuzmeatihoca
                  </a>
                  <div className="w-px h-4" style={{ background: `${D}18` }} />
                  <a href="tel:+905360684172"
                    className="flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-60"
                    style={{ color: `${D}60` }}
                  >
                    <FaPhone size={12} /> 0 536 068 41 72
                  </a>
                </motion.div>
              </div>

              {/* Right photo — full height, no border radius */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1, ease: EASE }}
                className="relative order-1 lg:order-2 min-h-[50vw] lg:min-h-0"
              >
                <img
                  src="/ati2.jpeg"
                  alt="Atilla Kartal havuzda"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 60%, ${L}30)` }} />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            SERTİFİKALAR — Dark, typographic
        ══════════════════════════════════════════ */}
        <section id="sertifikalar" className="py-16" style={{ background: D }}>
          <div className="max-w-7xl mx-auto px-6">

            <div className="mb-10">
              <Label light>Uzmanlık</Label>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
                <RevealText className="text-[clamp(2rem,4vw,3rem)] font-black tracking-tight text-white leading-tight">
                  Profesyonel Sertifikalar
                </RevealText>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0 }}
                  transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
                  className="text-sm md:pb-1 max-w-xs"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  Yüzme eğitiminde güven, yetkinlikten gelir.
                </motion.p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  num: "01",
                  level: "2. Kademe",
                  badge: B,
                  title: "Yüzme Antrenörü Sertifikası",
                  desc: "Türkiye Yüzme Federasyonu onaylı, profesyonel antrenörlük yetkinliği.",
                },
                {
                  num: "02",
                  level: "Gümüş Seviye",
                  badge: "#C0C0C0",
                  title: "Cankurtaran Belgesi",
                  desc: "Su güvenliği ve kurtarma konusunda ileri düzey eğitim almış, güvenilir antrenör.",
                },
              ].map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0 }}
                  transition={{ delay: i * 0.12, duration: 0.6, ease: EASE }}
                  className="rounded-2xl p-8 flex flex-col gap-6 relative"
                  style={{ background: "#0D1420", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  {/* TYF logo — top-left, sitting on the border */}
                  <img
                    src="/tyf-logo.png"
                    alt="Türkiye Yüzme Federasyonu"
                    className="absolute w-11 h-11 object-contain"
                    style={{ top: -22, left: -22, opacity: 0.9, filter: "drop-shadow(0 0 6px rgba(19,71,255,0.4))" }}
                  />

                  {/* big bg number */}
                  <div className="absolute top-4 right-6 text-8xl font-black leading-none select-none pointer-events-none" style={{ color: "rgba(255,255,255,0.04)" }}>{c.num}</div>

                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full" style={{ background: `${c.badge}20`, color: c.badge }}>
                      {c.level}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-white mb-2 leading-snug">{c.title}</h4>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>{c.desc}</p>
                  </div>

                  <div className="h-px w-full" style={{ background: `${c.badge}20` }} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            VİDEOLAR
        ══════════════════════════════════════════ */}
        <section id="videolar" className="py-16" style={{ background: "#0A0F1A" }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-10">
              <Label light>Eğitimden</Label>
              <RevealText className="text-[clamp(2rem,4vw,3rem)] font-black tracking-tight text-white leading-tight">
                Suda Geçen Zamanlar
              </RevealText>
            </div>

            <div className="grid md:grid-cols-2 gap-5 max-w-3xl">
              {[
                { id: "iRu50BNOHtk", delay: 0 },
                { id: "YMcGZBeVH4o", delay: 0.12 },
              ].map((v, i) => (
                <YTEmbed key={i} id={v.id} delay={v.delay} />
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            BÖLGELER — Dark, premium
        ══════════════════════════════════════════ */}
        <section id="bolge" className="py-20" style={{ background: "#080C14" }}>
          <div className="max-w-7xl mx-auto px-6">

            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14 gap-4">
              <div>
                <Label light>Hizmet alanı</Label>
                <RevealText className="text-[clamp(2rem,4.5vw,3.5rem)] font-black tracking-tight leading-tight text-white">
                  Nerede Ders Veriyorum?
                </RevealText>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
                className="text-sm leading-relaxed max-w-xs lg:text-right lg:pb-1"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                Kendi havuzunuzda ya da sitenizin tesisinde — İstanbul Anadolu Yakası genelinde hizmet.
              </motion.p>
            </div>

            {/* Area cards — premium */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { name: "Beykoz", sub: "Konutlar & Siteler", note: "Havuzlu villa ve kapalı tesisler" },
                { name: "Kavacık", sub: "Rezidans & Siteler", note: "Modern kompleks ve özel tesisler" },
                { name: "Üsküdar", sub: "Site Havuzları", note: "Kapalı site ve aile havuzları" },
                { name: "Ümraniye", sub: "Tesis & Siteler",  note: "Spor tesisi ve özel havuzlar" },
              ].map((a, i) => (
                <motion.div
                  key={a.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                  className="relative flex flex-col rounded-2xl overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  {/* Always-visible top gradient stripe */}
                  <div className="absolute top-0 left-0 right-0 h-[3px]"
                    style={{ background: `linear-gradient(90deg, ${B}, #4d8fff90, transparent)` }} />

                  <div className="p-6 pt-7 flex flex-col h-full gap-3">
                    {/* Header row */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black tracking-[0.25em] px-2.5 py-1 rounded-full"
                        style={{ background: `${B}22`, color: B }}>
                        0{i + 1}
                      </span>
                      <span className="text-[10px] font-semibold tracking-wide uppercase"
                        style={{ color: "rgba(255,255,255,0.22)" }}>
                        Aktif Bölge
                      </span>
                    </div>

                    {/* City name */}
                    <div>
                      <h3 className="text-3xl font-black tracking-tight text-white leading-none mb-1">{a.name}</h3>
                      <p className="text-[11px] font-bold" style={{ color: B }}>{a.sub}</p>
                    </div>

                    {/* Note */}
                    <p className="text-xs leading-relaxed mt-auto pt-2"
                      style={{ color: "rgba(255,255,255,0.35)", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                      {a.note}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom CTA strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
              className="flex flex-col sm:flex-row items-center justify-between gap-5 rounded-2xl px-8 py-6"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${B}18` }}
                >
                  <FaWhatsapp size={18} style={{ color: B }} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Bölgeniz listede yok mu?</p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
                    İstanbul'un diğer bölgelerinde de ders talebinde bulunabilirsiniz.
                  </p>
                </div>
              </div>
              <motion.a
                href="https://wa.me/905360684172"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="flex-shrink-0 flex items-center gap-2 font-bold text-sm px-6 py-3 rounded-full text-white"
                style={{ background: B }}
              >
                <FaWhatsapp size={13} /> WhatsApp'tan sor
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            BIG CTA — Full dark
        ══════════════════════════════════════════ */}
        <section className="relative py-24 overflow-hidden" style={{ background: D }}>
          <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-center overflow-hidden">
            <div className="text-[20vw] font-black opacity-[0.025] text-white tracking-tighter whitespace-nowrap">
              DERS AL
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
            <Label light>İletişim</Label>
            <RevealText className="text-[clamp(2.5rem,6vw,5rem)] font-black text-white tracking-tighter leading-[1.0] mb-2">
              Seansı
            </RevealText>
            <RevealText delay={0.1} className="text-[clamp(2.5rem,6vw,5rem)] font-black tracking-tighter leading-[1.0] mb-6" style={{
              background: `linear-gradient(135deg, #6db3ff 0%, ${B} 55%, #0033cc 100%)`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>
              Planla.
            </RevealText>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: EASE }}
              className="text-sm mb-8 max-w-xs leading-relaxed"
              style={{ color: "rgba(255,255,255,0.6)" }}
            >
              WhatsApp üzerinden hızlıca yazın, birlikte uygun gün ve saati belirleyelim.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
              className="flex flex-col sm:flex-row items-center gap-3"
            >
              <motion.a
                href="https://wa.me/905360684172"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2.5 font-bold text-sm px-8 py-4 rounded-full"
                style={{ background: "white", color: D }}
              >
                <FaWhatsapp size={15} style={{ color: "#25D366" }} /> WhatsApp'tan yaz
              </motion.a>
              <a
                href="tel:+905360684172"
                className="flex items-center gap-2 font-medium text-sm px-8 py-4 rounded-full transition-all hover:opacity-80"
                style={{ border: "1px solid rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.75)" }}
              >
                <FaPhone size={12} /> 0 536 068 41 72
              </a>
            </motion.div>
          </div>
        </section>

      </main>

      {/* ══════════════════════════════════════════
          PRE-FOOTER CTA SECTION — Premium
      ══════════════════════════════════════════ */}
      <section id="iletisim" className="relative overflow-hidden py-24" style={{ background: "#07090F" }}>
        {/* Ambient glow blobs */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute top-[-80px] left-[10%] w-[520px] h-[520px] rounded-full opacity-[0.13]"
            style={{ background: `radial-gradient(circle, ${B}, transparent 70%)`, filter: "blur(60px)" }} />
          <div className="absolute bottom-[-60px] right-[8%] w-[380px] h-[380px] rounded-full opacity-[0.09]"
            style={{ background: `radial-gradient(circle, #4d8fff, transparent 70%)`, filter: "blur(50px)" }} />
        </div>

        {/* Subtle grid overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8"
            style={{ background: `${B}18`, border: `1px solid ${B}30` }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#4dff91" }} />
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase" style={{ color: B }}>
              Aynı Gün Dönüş Garantisi
            </span>
          </motion.div>

          {/* Headline */}
          <RevealText className="text-[clamp(2.8rem,7vw,5.5rem)] font-black text-white tracking-tighter leading-[0.95] mb-3">
            Hemen Ders Planı
          </RevealText>
          <RevealText delay={0.08} className="text-[clamp(2.8rem,7vw,5.5rem)] font-black tracking-tighter leading-[0.95] mb-8"
            style={{ background: `linear-gradient(135deg, #6db3ff 0%, ${B} 55%, #0033cc 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Oluşturun.
          </RevealText>

          {/* Sub-copy */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6, ease: EASE }}
            className="text-base mb-10 max-w-md mx-auto leading-relaxed"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            WhatsApp'tan bir mesaj atın — birlikte en uygun gün ve saati belirleyelim.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.28, duration: 0.6, ease: EASE }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
          >
            <motion.a
              href="https://wa.me/905360684172"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 font-bold text-sm px-8 py-4 rounded-2xl text-white shadow-lg"
              style={{ background: "linear-gradient(135deg, #25D366, #1da851)", boxShadow: "0 8px 32px rgba(37,211,102,0.28)" }}
            >
              <FaWhatsapp size={18} /> WhatsApp'tan Yaz
            </motion.a>
            <motion.a
              href="tel:+905360684172"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 font-semibold text-sm px-8 py-4 rounded-2xl transition-all"
              style={{ border: "1px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.8)", background: "rgba(255,255,255,0.04)" }}
            >
              <FaPhone size={14} /> 0 536 068 41 72
            </motion.a>
          </motion.div>

          {/* Trust signals row */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.7, ease: EASE }}
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
          >
            {[
              { icon: "✓", label: "TYF Sertifikalı Antrenör" },
              { icon: "✓", label: "Birebir Özel Ders" },
              { icon: "✓", label: "Esnek Saat Seçeneği" },
              { icon: "✓", label: "Her Yaşa Uygun Program" },
            ].map((t) => (
              <span key={t.label} className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "rgba(255,255,255,0.38)" }}>
                <span style={{ color: "#4dff91" }}>{t.icon}</span> {t.label}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════ */}
      <footer style={{ background: "#060A12" }}>


        {/* Main footer body */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

            {/* Brand column */}
            <div className="sm:col-span-2 lg:col-span-1">
              <img src="/logo-dark.png" alt="Atilla Kartal" className="h-12 w-auto mb-4" />
              <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.5)" }}>
                İstanbul Anadolu Yakası'nda kişiye özel birebir yüzme eğitimi.
              </p>
              <div className="flex gap-3">
                {[
                  { href: "https://www.instagram.com/yuzmeatihoca", icon: <FaInstagram size={16} />, label: "Instagram" },
                  { href: "https://wa.me/905360684172", icon: <FaWhatsapp size={16} />, label: "WhatsApp" },
                  { href: "tel:+905360684172", icon: <FaPhone size={14} />, label: "Telefon" },
                ].map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={s.label}
                    whileHover={{ scale: 1.1, y: -1 }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                    style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Sayfalar */}
            <div>
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase mb-4" style={{ color: "rgba(255,255,255,0.35)" }}>Sayfalar</p>
              <ul className="flex flex-col gap-3">
                {navLinks.map((l) => (
                  <li key={l.name}>
                    <a href={l.href} className="text-sm font-medium transition-opacity hover:opacity-100" style={{ color: "rgba(255,255,255,0.6)" }}>
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hizmetler */}
            <div>
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase mb-4" style={{ color: "rgba(255,255,255,0.35)" }}>Hizmetler</p>
              <ul className="flex flex-col gap-3">
                {["Çocuklara Yüzme", "Yetişkin Dersleri", "İleri Teknik", "Özel Program"].map((t) => (
                  <li key={t}>
                    <a href="#hizmetler" className="text-sm font-medium transition-opacity hover:opacity-100" style={{ color: "rgba(255,255,255,0.6)" }}>{t}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* İletişim */}
            <div>
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase mb-4" style={{ color: "rgba(255,255,255,0.35)" }}>İletişim</p>
              <ul className="flex flex-col gap-3">
                <li>
                  <a href="tel:+905360684172" className="text-sm font-medium flex items-center gap-2 transition-opacity hover:opacity-100" style={{ color: "rgba(255,255,255,0.6)" }}>
                    <FaPhone size={12} /> 0 536 068 41 72
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/905360684172" target="_blank" rel="noopener noreferrer" className="text-sm font-medium flex items-center gap-2 transition-opacity hover:opacity-100" style={{ color: "rgba(255,255,255,0.6)" }}>
                    <FaWhatsapp size={13} /> WhatsApp
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/yuzmeatihoca" target="_blank" rel="noopener noreferrer" className="text-sm font-medium flex items-center gap-2 transition-opacity hover:opacity-100" style={{ color: "rgba(255,255,255,0.6)" }}>
                    <FaInstagram size={13} /> @yuzmeatihoca
                  </a>
                </li>
                <li className="pt-1">
                  <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.35)" }}>
                    Beykoz · Kavacık<br />Üsküdar · Ümraniye
                  </p>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
              © {new Date().getFullYear()} Atilla Kartal — Tüm Hakları Saklıdır.
            </p>
            <a href="https://birebiryuzmedersi.com" className="text-xs transition-opacity hover:opacity-70" style={{ color: "rgba(255,255,255,0.3)" }}>
              birebiryuzmedersi.com
            </a>
            <a
              href="https://toov.com.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 group transition-opacity hover:opacity-80"
            >
              <span className="text-[10px] font-semibold tracking-[0.15em] uppercase" style={{ color: "rgba(255,255,255,0.28)" }}>
                Geliştirici
              </span>
              <img src="/toov-logo.png" alt="TOOV" className="h-7 w-auto opacity-40 group-hover:opacity-60 transition-opacity" />
            </a>
          </div>
        </div>
      </footer>

      {/* ══════ Floating WhatsApp ══════ */}
      <motion.a
        href="https://wa.me/905360684172"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile iletişime geçin"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-6 right-6 z-50 w-13 h-13 flex items-center justify-center rounded-full shadow-2xl"
        style={{ background: "#25D366", width: 52, height: 52 }}
      >
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{ scale: [1, 1.7, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
          style={{ background: "#25D366" }}
        />
        <FaWhatsapp size={24} color="white" className="relative z-10" />
      </motion.a>

    </div>
  );
}
