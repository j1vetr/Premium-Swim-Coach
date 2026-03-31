import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { FaInstagram, FaWhatsapp, FaPhone, FaBars, FaXmark, FaAward, FaShield } from "react-icons/fa6";

/* ─────────────── Animation Variants ─────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ─────────────── Count-up hook ─────────────── */
function useCountUp(target: number, duration = 1.8) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return { ref, count };
}

/* ─────────────── Tilt card hook ─────────────── */
function useTilt() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-50, 50], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-50, 50], [-6, 6]), { stiffness: 300, damping: 30 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return { rotateX, rotateY, onMove, onLeave };
}

/* ─────────────── Stat Card ─────────────── */
function StatCard({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, count } = useCountUp(value);
  return (
    <div className="text-center px-4">
      <div className="flex items-end justify-center gap-0.5">
        <span ref={ref} className="text-3xl font-bold text-primary leading-none">{count}</span>
        <span className="text-xl font-bold text-primary leading-none pb-0.5">{suffix}</span>
      </div>
      <p className="text-xs font-medium text-foreground/50 mt-1 tracking-wide uppercase">{label}</p>
    </div>
  );
}

/* ─────────────── Marquee Band ─────────────── */
const MARQUEE_ITEMS = [
  "Birebir Eğitim",
  "Sertifikalı Antrenör",
  "Kendi Havuzunuzda",
  "Güvenli Öğrenme",
  "Çocuklar & Yetişkinler",
  "Beykoz · Kavacık · Üsküdar · Ümraniye",
  "2. Kademe Antrenörü",
  "Kişiye Özel Program",
];

function MarqueeBand({ dark = false }: { dark?: boolean }) {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      className={`overflow-hidden py-4 ${dark ? "bg-primary text-primary-foreground" : "bg-foreground text-white"}`}
    >
      <div className="marquee-track select-none">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 mx-6 text-sm font-medium tracking-wide whitespace-nowrap opacity-90">
            <span className={`w-1.5 h-1.5 rounded-full ${dark ? "bg-primary-foreground/60" : "bg-white/40"}`} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────── Service Card ─────────────── */
function ServiceCard({
  tag, title, desc, index,
}: { tag: string; title: string; desc: string; index: number }) {
  const tilt = useTilt();
  return (
    <motion.div
      style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformPerspective: 800 }}
      onMouseMove={tilt.onMove}
      onMouseLeave={tilt.onLeave}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      custom={index * 0.12}
      variants={fadeUp}
      className="relative bg-white border border-border rounded-2xl p-7 flex flex-col gap-4 group cursor-default
                 hover:border-primary/30 hover:shadow-xl transition-all duration-300"
    >
      <span className="text-[10px] font-semibold tracking-widest text-primary uppercase">{tag}</span>
      <h4 className="text-lg font-semibold text-foreground">{title}</h4>
      <p className="text-sm text-foreground/60 leading-relaxed flex-grow">{desc}</p>
      <a
        href="https://wa.me/905360684172"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:gap-3 transition-all duration-300"
      >
        Bilgi Al <span>→</span>
      </a>
    </motion.div>
  );
}

/* ─────────────── Main Component ─────────────── */
export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const heroImgY = useTransform(scrollY, [0, 600], [0, 80]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "Hizmetler", href: "#hizmetler" },
    { name: "Hakkımda", href: "#hakkimda" },
    { name: "Sertifikalar", href: "#sertifikalar" },
    { name: "Videolar", href: "#videolar" },
    { name: "Bölgeler", href: "#bolge" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden font-sans">

      {/* ══════════ NAVBAR ══════════ */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${isScrolled
            ? "bg-white/80 backdrop-blur-xl border-b border-border/60 py-3 shadow-sm"
            : "bg-transparent py-5"
          }`}
      >
        <div className="max-w-6xl mx-auto px-5 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <motion.div
              className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              AK
            </motion.div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold text-foreground tracking-tight">Atilla Kartal</span>
              <span className="text-[10px] text-foreground/45 font-medium tracking-widest uppercase">Yüzme Antrenörü</span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="nav-link px-3 py-1.5 text-[13px] font-medium text-foreground/70 hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+905360684172"
              className="flex items-center gap-1.5 text-[13px] font-medium text-foreground/60 hover:text-primary transition-colors"
            >
              <FaPhone size={12} />
              <span>0 536 068 41 72</span>
            </a>
            <motion.a
              href="https://wa.me/905360684172"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-1.5 bg-primary text-primary-foreground text-[13px] font-semibold px-4 py-2 rounded-full hover:bg-primary/90 transition-colors shadow-md"
            >
              <FaWhatsapp size={13} />
              İletişime Geç
            </motion.a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-foreground z-50 relative"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menüyü aç/kapat"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen
                ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><FaXmark size={22} /></motion.span>
                : <motion.span key="bars" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><FaBars size={22} /></motion.span>
              }
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-white/97 backdrop-blur-xl flex flex-col pt-28 pb-12 px-8"
          >
            <motion.nav
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-2 mb-10"
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  variants={fadeUp}
                  custom={i * 0.06}
                  className="text-2xl font-semibold text-foreground/80 hover:text-primary py-2 border-b border-border/40 transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </motion.nav>
            <motion.div variants={fadeUp} custom={0.4} initial="hidden" animate="visible" className="flex flex-col gap-3 mt-auto">
              <a href="tel:+905360684172" className="flex items-center justify-center gap-2 text-base font-semibold text-primary py-3 rounded-xl border border-primary/30">
                <FaPhone /> 0 536 068 41 72
              </a>
              <a href="https://wa.me/905360684172" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 text-base font-semibold bg-[#25D366] text-white py-3 rounded-xl">
                <FaWhatsapp size={18} /> WhatsApp'tan Yazın
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">

        {/* ══════════ HERO ══════════ */}
        <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
          {/* BG gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-background to-sky-50/60" />
          {/* Decorative circles */}
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.35, 0.25] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-100px] right-[-80px] w-[480px] h-[480px] rounded-full bg-primary/8 blur-3xl pointer-events-none"
          />
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-[-80px] left-[-60px] w-[360px] h-[360px] rounded-full bg-sky-400/12 blur-3xl pointer-events-none"
          />

          <div className="max-w-6xl mx-auto px-5 relative z-10 w-full">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

              {/* Left: Text */}
              <motion.div
                variants={stagger}
                initial="hidden"
                animate="visible"
                className="flex flex-col items-start"
              >
                <motion.div
                  variants={fadeUp}
                  custom={0}
                  className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-6 tracking-wide"
                >
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                  İstanbul Anadolu Yakası · Özel Ders
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  custom={0.1}
                  className="text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-foreground leading-[1.12] tracking-tight mb-5"
                >
                  Kendi Havuzunuzda,
                  <br />
                  <span className="shimmer-text">Birebir</span>
                  {" "}Yüzme Dersi
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  custom={0.2}
                  className="text-base text-foreground/60 leading-relaxed mb-8 max-w-md"
                >
                  Kalabalıktan uzak, sadece size özel profesyonel yüzme eğitimi.
                  Atilla Kartal ile suyun içinde özgüvenle ilerleyin.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  custom={0.3}
                  className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mb-10"
                >
                  <motion.a
                    href="https://wa.me/905360684172"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold text-sm px-6 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all"
                  >
                    <FaWhatsapp size={16} /> Ders Planı Oluştur
                  </motion.a>
                  <motion.a
                    href="#hakkimda"
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center justify-center gap-2 border border-border text-foreground/70 font-medium text-sm px-6 py-3.5 rounded-full hover:border-primary/30 hover:text-primary transition-all"
                  >
                    Daha Fazla Bilgi
                  </motion.a>
                </motion.div>

                {/* Stats row */}
                <motion.div
                  variants={fadeUp}
                  custom={0.4}
                  className="flex items-center gap-6 divide-x divide-border"
                >
                  <StatCard value={10} suffix="+" label="Yıl Deneyim" />
                  <StatCard value={200} suffix="+" label="Öğrenci" />
                  <StatCard value={4} suffix="" label="Bölge" />
                </motion.div>
              </motion.div>

              {/* Right: Photo */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex justify-center"
              >
                <div className="relative w-full max-w-sm lg:max-w-none">
                  {/* Decorative border offset */}
                  <div className="absolute inset-0 rounded-[2rem] bg-primary/10 translate-x-3 translate-y-3" />
                  <motion.div style={{ y: heroImgY }} className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5]">
                    <img
                      src="/ati1.jpeg"
                      alt="Atilla Kartal — Özel Yüzme Antrenörü"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
                  </motion.div>

                  {/* Floating badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.7, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.9 }}
                    className="absolute -bottom-5 -left-5 glass rounded-2xl px-4 py-3 shadow-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                        <FaAward size={16} />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-foreground leading-none mb-0.5">Sertifikalı</p>
                        <p className="text-[10px] text-foreground/50">2. Kademe Antrenör</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Instagram badge */}
                  <motion.a
                    href="https://www.instagram.com/yuzmeatihoca"
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="absolute -top-4 -right-4 glass rounded-xl px-3 py-2 shadow-lg flex items-center gap-2"
                  >
                    <FaInstagram size={14} className="text-pink-500" />
                    <span className="text-[11px] font-semibold text-foreground">@yuzmeatihoca</span>
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ══════════ MARQUEE ══════════ */}
        <MarqueeBand />

        {/* ══════════ HİZMETLER ══════════ */}
        <section id="hizmetler" className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-5">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="mb-12"
            >
              <motion.p variants={fadeUp} custom={0} className="text-xs font-semibold tracking-widest text-primary uppercase mb-2">Hizmetler</motion.p>
              <motion.h2 variants={fadeUp} custom={0.08} className="text-2xl md:text-3xl font-bold text-foreground tracking-tight mb-3">
                Kim İçin Uygun?
              </motion.h2>
              <motion.p variants={fadeUp} custom={0.16} className="text-sm text-foreground/55 max-w-md">
                Her yaştan, her seviyeden öğrenciye kişiselleştirilmiş yüzme eğitimi sunuyorum.
              </motion.p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-5 mb-14">
              <ServiceCard
                index={0}
                tag="4 – 14 Yaş"
                title="Çocuklar"
                desc="Su korkusunu aşmak ve temel yüzme tekniklerini güvenle öğrenmek isteyen çocuklar için oyun tabanlı, ilgi çekici ders planları."
              />
              <ServiceCard
                index={1}
                tag="Her Seviyeye Uygun"
                title="Yetişkinler"
                desc="Sıfırdan başlamak ya da mevcut tekniğini geliştirmek isteyen yetişkinler için kendi temponuzda, rahat bir ortamda özel program."
              />
              <ServiceCard
                index={2}
                tag="Teknik Geliştirme"
                title="İleri Seviye"
                desc="Solunum döngüsünü ve vuruş verimini optimize etmek isteyen yüzücüler için analiz odaklı, hedef belirleme seansları."
              />
            </div>

            {/* Lesson Flow */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={stagger}
              className="bg-primary rounded-3xl p-8 md:p-10 relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_30%_50%,white,transparent_60%)] pointer-events-none" />
              <motion.p variants={fadeUp} custom={0} className="text-xs font-semibold tracking-widest text-primary-foreground/60 uppercase mb-2">Ders Akışı</motion.p>
              <motion.h3 variants={fadeUp} custom={0.08} className="text-xl font-bold text-primary-foreground mb-8">
                Tipik Bir Seans Nasıl İşler?
              </motion.h3>
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5 relative z-10">
                {[
                  { n: "01", t: "Değerlendirme", d: "Seviye ve hedef belirleme" },
                  { n: "02", t: "Isınma", d: "Su alışkanlığı ve güvenli giriş" },
                  { n: "03", t: "Teknik Çalışması", d: "Hedefe özel egzersizler" },
                  { n: "04", t: "Geri Bildirim", d: "İlerleme ve sonraki plan" },
                ].map((s, i) => (
                  <motion.div key={i} variants={fadeUp} custom={i * 0.08} className="flex flex-col gap-2">
                    <span className="text-3xl font-black text-primary-foreground/15 leading-none">{s.n}</span>
                    <h5 className="text-sm font-semibold text-primary-foreground">{s.t}</h5>
                    <p className="text-xs text-primary-foreground/60">{s.d}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ══════════ MARQUEE 2 ══════════ */}
        <MarqueeBand dark />

        {/* ══════════ HAKKIMDA ══════════ */}
        <section id="hakkimda" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Photo */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative order-2 lg:order-1"
              >
                <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] shadow-xl">
                  <img src="/ati2.jpeg" alt="Atilla Kartal Havuzda" className="w-full h-full object-cover" />
                </div>
                {/* Decorative corner */}
                <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-full bg-primary/8 blur-xl pointer-events-none" />
              </motion.div>

              {/* Text */}
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="flex flex-col order-1 lg:order-2"
              >
                <motion.p variants={fadeUp} custom={0} className="text-xs font-semibold tracking-widest text-primary uppercase mb-2">Hakkımda</motion.p>
                <motion.h2 variants={fadeUp} custom={0.08} className="text-2xl md:text-3xl font-bold text-foreground tracking-tight mb-5 leading-snug">
                  Suyu Hissetmek,<br />Öğrenmenin Yarısıdır.
                </motion.h2>
                <motion.p variants={fadeUp} custom={0.16} className="text-sm text-foreground/60 leading-relaxed mb-4">
                  Ben Atilla Kartal. Yüzme, benim için bir spor değil; suyla kurulan bir güven bağıdır.
                  Birebir eğitimde tüm dikkatim sadece sizin ya da çocuğunuzun üzerinde olur.
                </motion.p>
                <motion.p variants={fadeUp} custom={0.22} className="text-sm text-foreground/60 leading-relaxed mb-7">
                  Toplu derslerin aksine, öğrenme süreciniz çok daha hızlı, güvenli ve keyifli ilerler.
                  Kendi havuzunuzun konforunda, sizin hızınıza göre şekillenen bir program sunuyorum.
                </motion.p>

                {/* Feature pills */}
                <motion.div variants={fadeUp} custom={0.28} className="flex flex-wrap gap-2 mb-7">
                  {["Kişiye Özel Program", "Esnek Saat", "Kendi Havuzunuz", "Anında Geri Bildirim"].map((tag) => (
                    <span key={tag} className="text-xs font-medium bg-primary/8 text-primary px-3 py-1.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </motion.div>

                <motion.div variants={fadeUp} custom={0.34} className="flex items-center gap-3">
                  <a href="https://www.instagram.com/yuzmeatihoca" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-foreground/60 hover:text-primary transition-colors"
                  >
                    <FaInstagram size={16} /> @yuzmeatihoca
                  </a>
                  <span className="w-px h-4 bg-border" />
                  <a href="tel:+905360684172"
                    className="flex items-center gap-2 text-sm font-medium text-foreground/60 hover:text-primary transition-colors"
                  >
                    <FaPhone size={13} /> 0 536 068 41 72
                  </a>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ══════════ SERTİFİKALAR ══════════ */}
        <section id="sertifikalar" className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-5">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="mb-10"
            >
              <motion.p variants={fadeUp} custom={0} className="text-xs font-semibold tracking-widest text-primary uppercase mb-2">Uzmanlık & Güven</motion.p>
              <motion.h2 variants={fadeUp} custom={0.08} className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
                Profesyonel Sertifikalar
              </motion.h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-5">
              {[
                {
                  icon: <FaAward size={28} />,
                  level: "2. Kademe",
                  title: "Yüzme Antrenörü Sertifikası",
                  desc: "Türkiye Yüzme Federasyonu tarafından onaylı, profesyonel antrenörlük yetkinliği.",
                  delay: 0,
                },
                {
                  icon: <FaShield size={28} />,
                  level: "Gümüş Seviye",
                  title: "Cankurtaran Belgesi",
                  desc: "Su güvenliği ve kurtarma konusunda ileri düzey eğitim almış, güvenilir antrenör.",
                  delay: 0.1,
                },
              ].map((cert, i) => (
                <motion.div
                  key={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  custom={cert.delay}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  className="relative bg-white border border-border rounded-2xl p-7 flex gap-5 hover:shadow-lg hover:border-primary/20 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    {cert.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold tracking-widest text-primary uppercase">{cert.level}</span>
                    <h4 className="text-base font-semibold text-foreground mt-0.5 mb-2">{cert.title}</h4>
                    <p className="text-sm text-foreground/55 leading-relaxed">{cert.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ VİDEOLAR ══════════ */}
        <section id="videolar" className="py-20 bg-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(213_90%_32%/0.15),transparent_70%)] pointer-events-none" />
          <div className="max-w-6xl mx-auto px-5 relative z-10">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="mb-10"
            >
              <motion.p variants={fadeUp} custom={0} className="text-xs font-semibold tracking-widest text-white/50 uppercase mb-2">Eğitimden Kesitler</motion.p>
              <motion.h2 variants={fadeUp} custom={0.08} className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Suda Geçen Zamanlar
              </motion.h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-5 max-w-2xl mx-auto md:max-w-none">
              {[
                { url: "https://www.youtube.com/embed/iRu50BNOHtk", delay: 0 },
                { url: "https://www.youtube.com/embed/YMcGZBeVH4o", delay: 0.12 },
              ].map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: v.delay, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.015 }}
                  className="aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl bg-black"
                >
                  <iframe
                    width="100%"
                    height="100%"
                    src={v.url}
                    title="Yüzme dersi videosu"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ HİZMET BÖLGELERİ ══════════ */}
        <section id="bolge" className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-5">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="mb-10"
            >
              <motion.p variants={fadeUp} custom={0} className="text-xs font-semibold tracking-widest text-primary uppercase mb-2">Neredeyim?</motion.p>
              <motion.h2 variants={fadeUp} custom={0.08} className="text-2xl md:text-3xl font-bold text-foreground tracking-tight mb-3">
                Hizmet Bölgeleri
              </motion.h2>
              <motion.p variants={fadeUp} custom={0.16} className="text-sm text-foreground/55 max-w-sm">
                İstanbul Anadolu Yakası'nda kendi havuzunuzun bulunduğu veya sitenizin tesisindeki havuzlarda ders veriyorum.
              </motion.p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: "Beykoz", idx: 0 },
                { name: "Kavacık", idx: 1 },
                { name: "Üsküdar", idx: 2 },
                { name: "Ümraniye", idx: 3 },
              ].map((area) => (
                <motion.div
                  key={area.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: area.idx * 0.08 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="bg-white border border-border rounded-2xl py-6 px-4 flex flex-col items-center gap-2 hover:border-primary/30 hover:shadow-md transition-all cursor-default"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/8 text-primary flex items-center justify-center text-xs font-bold">
                    {area.idx + 1}
                  </div>
                  <span className="font-semibold text-sm text-foreground">{area.name}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA block */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-10 rounded-2xl bg-white border border-border p-8 flex flex-col md:flex-row items-center justify-between gap-5"
            >
              <div>
                <h3 className="text-lg font-bold text-foreground mb-1">Bölgeniz listede var mı?</h3>
                <p className="text-sm text-foreground/55">Şehrin başka bölgelerinde de talepte bulunabilirsiniz — beraber değerlendirelim.</p>
              </div>
              <motion.a
                href="https://wa.me/905360684172"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="flex-shrink-0 flex items-center gap-2 bg-primary text-primary-foreground text-sm font-semibold px-5 py-3 rounded-full shadow-md hover:bg-primary/90 transition-colors"
              >
                <FaWhatsapp size={15} /> Hemen Sorun
              </motion.a>
            </motion.div>
          </div>
        </section>

      </main>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="bg-foreground text-white pt-16 pb-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid md:grid-cols-3 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">AK</div>
                <div className="flex flex-col leading-none">
                  <span className="text-sm font-semibold tracking-tight">Atilla Kartal</span>
                  <span className="text-[10px] text-white/40 tracking-widest uppercase">Yüzme Antrenörü</span>
                </div>
              </div>
              <p className="text-xs text-white/45 leading-relaxed max-w-xs mb-5">
                Kendi havuzunuzun konforunda, kişiselleştirilmiş birebir yüzme eğitimi.
                İstanbul Anadolu Yakası'nda hizmet.
              </p>
              <div className="flex gap-3">
                <motion.a
                  href="https://www.instagram.com/yuzmeatihoca"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center hover:bg-gradient-to-tr hover:from-yellow-400 hover:to-pink-500 text-white/70 hover:text-white transition-all"
                >
                  <FaInstagram size={15} />
                </motion.a>
                <motion.a
                  href="https://wa.me/905360684172"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center hover:bg-[#25D366] text-white/70 hover:text-white transition-all"
                >
                  <FaWhatsapp size={15} />
                </motion.a>
                <motion.a
                  href="tel:+905360684172"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center hover:bg-primary text-white/70 hover:text-white transition-all"
                >
                  <FaPhone size={13} />
                </motion.a>
              </div>
            </div>

            {/* Links */}
            <div>
              <p className="text-xs font-semibold tracking-widest text-white/30 uppercase mb-4">Sayfalar</p>
              <ul className="flex flex-col gap-2.5">
                {[
                  { name: "Hizmetler", href: "#hizmetler" },
                  { name: "Hakkımda", href: "#hakkimda" },
                  { name: "Sertifikalar", href: "#sertifikalar" },
                  { name: "Videolar", href: "#videolar" },
                  { name: "Hizmet Bölgeleri", href: "#bolge" },
                ].map((l) => (
                  <li key={l.name}>
                    <a href={l.href} className="text-sm text-white/55 hover:text-white transition-colors">{l.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="text-xs font-semibold tracking-widest text-white/30 uppercase mb-4">İletişim</p>
              <ul className="flex flex-col gap-4">
                <li>
                  <a href="tel:+905360684172" className="flex items-center gap-3 group">
                    <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                      <FaPhone size={11} />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/35 mb-0.5">Telefon</p>
                      <p className="text-sm font-medium group-hover:text-primary transition-colors">0 536 068 41 72</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/905360684172" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                    <div className="w-8 h-8 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all">
                      <FaWhatsapp size={14} />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/35 mb-0.5">WhatsApp</p>
                      <p className="text-sm font-medium group-hover:text-[#25D366] transition-colors">Mesaj Gönderin</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/yuzmeatihoca" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                    <div className="w-8 h-8 rounded-full bg-pink-500/15 text-pink-400 flex items-center justify-center group-hover:bg-pink-500 group-hover:text-white transition-all">
                      <FaInstagram size={14} />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/35 mb-0.5">Instagram</p>
                      <p className="text-sm font-medium group-hover:text-pink-400 transition-colors">@yuzmeatihoca</p>
                    </div>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-white/8 flex flex-col sm:flex-row justify-between items-center gap-2 text-white/25 text-xs">
            <p>© {new Date().getFullYear()} Atilla Kartal · Tüm hakları saklıdır.</p>
            <p>birebiryuzmedersi.com</p>
          </div>
        </div>
      </footer>

      {/* ══════════ FIXED WHATSAPP CTA ══════════ */}
      <motion.a
        href="https://wa.me/905360684172"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile iletişime geçin"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 300 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl"
        style={{
          boxShadow: "0 0 0 0 rgba(37,211,102,0.5)",
        }}
      >
        <motion.div
          className="absolute inset-0 rounded-full bg-[#25D366]"
          animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
        />
        <FaWhatsapp size={26} className="relative z-10" />
      </motion.a>
    </div>
  );
}
