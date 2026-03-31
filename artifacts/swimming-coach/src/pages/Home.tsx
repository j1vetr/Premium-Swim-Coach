import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { FaInstagram, FaWhatsapp, FaPhone, FaBars, FaXmark } from "react-icons/fa6";
import { Button } from "@/components/ui/button";

// Reusable animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const SectionHeading = ({ subtitle, title }: { subtitle: string; title: string }) => (
  <motion.div 
    className="text-center mb-16"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={fadeInUp}
  >
    <h3 className="text-sm font-semibold tracking-widest text-primary uppercase mb-3">{subtitle}</h3>
    <h2 className="text-3xl md:text-5xl font-serif text-foreground font-medium">{title}</h2>
  </motion.div>
);

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 300]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Hizmetler", href: "#hizmetler" },
    { name: "Hakkımda", href: "#hakkimda" },
    { name: "Sertifikalar", href: "#sertifikalar" },
    { name: "Videolar", href: "#videolar" },
    { name: "Hizmet Bölgeleri", href: "#hizmet-bolgeleri" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      {/* Navbar */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent ${
          isScrolled ? "bg-white/80 backdrop-blur-md border-border shadow-sm py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group z-50 relative">
            <span className={`text-2xl font-serif tracking-tight font-semibold transition-colors ${isScrolled ? 'text-primary' : 'text-primary'}`}>
              Atilla Kartal
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <Button asChild className="rounded-full px-6 bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all">
              <a href="https://wa.me/905360684172" target="_blank" rel="noopener noreferrer">
                İletişime Geçin
              </a>
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden z-50 relative p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FaXmark size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl pt-32 px-6 pb-12 flex flex-col md:hidden"
          >
            <nav className="flex flex-col gap-6 text-center mb-12">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-serif text-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="mt-auto flex flex-col items-center gap-6">
              <a href="tel:+905360684172" className="flex items-center gap-3 text-lg text-primary font-medium">
                <FaPhone /> 0 536 068 41 72
              </a>
              <Button asChild className="w-full rounded-full py-6 text-lg bg-[#25D366] hover:bg-[#20bd5a] text-white">
                <a href="https://wa.me/905360684172" target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp className="mr-2" size={20} /> WhatsApp'tan Yazın
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[90vh] min-h-[600px] flex items-center pt-20 overflow-hidden bg-blue-50/50">
          {/* Subtle animated background shapes */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div 
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.4, 0.3],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl"
            />
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.3, 0.2],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-400/10 blur-3xl"
            />
          </div>

          <div className="container relative z-10 mx-auto px-6 h-full flex flex-col lg:flex-row items-center justify-center gap-12">
            <motion.div 
              className="lg:w-1/2 flex flex-col items-start"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.span variants={fadeInUp} className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                Premium Yüzme Eğitimi
              </motion.span>
              <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.1] text-foreground mb-6">
                Kendi Havuzunuzda <br/><span className="text-primary italic">Ayrıcalıklı</span> Yüzme Deneyimi
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-foreground/70 mb-10 max-w-xl leading-relaxed">
                Kalabalıktan uzak, sadece size odaklanan profesyonel ve kişiselleştirilmiş yüzme dersleri. Suyun tadını güvenle ve zarafetle çıkarın.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Button asChild size="lg" className="rounded-full px-8 py-6 text-base bg-primary hover:bg-primary/90 text-white shadow-xl hover:shadow-2xl transition-all">
                  <a href="https://wa.me/905360684172" target="_blank" rel="noopener noreferrer">
                    Ders Planı Oluştur
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full px-8 py-6 text-base border-primary/20 text-primary hover:bg-primary/5 transition-all">
                  <a href="#hakkimda">Daha Fazla Bilgi</a>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div 
              className="lg:w-1/2 w-full max-w-md lg:max-w-none relative"
              style={{ y: heroY, opacity: heroOpacity }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10"></div>
                <img 
                  src="/ati1.jpeg" 
                  alt="Atilla Kartal Havuzda" 
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl z-20 max-w-[240px]"
              >
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-serif font-bold text-xl">
                    10+
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Yıllık</p>
                    <p className="text-xs text-foreground/60">Tecrübe</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Services / Ders Detayları Section */}
        <section id="hizmetler" className="py-24 md:py-32 bg-white">
          <div className="container mx-auto px-6">
            <SectionHeading subtitle="Hizmetler" title="Birebir Özel Yüzme Dersi" />
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  audience: "Çocuklar",
                  desc: "Su korkusunu aşmak, temel yüzme tekniklerini ve güvenli su davranışını öğrenmek isteyen çocuklar için kişiselleştirilmiş eğitim. Yaş ve gelişim düzeyine göre uyarlanan oyun tabanlı ders planları.",
                  detail: "4–14 yaş arası"
                },
                {
                  audience: "Yetişkinler",
                  desc: "Sıfırdan öğrenmek ya da mevcut tekniğini geliştirmek isteyen yetişkinler için özel program. Grup ortamının verdiği utanç kaygısı olmadan, kendi hızınızda, rahat bir ortamda ilerliyorsunuz.",
                  detail: "Her seviyeye uygun"
                },
                {
                  audience: "İleri Seviye",
                  desc: "Tekniğini mükemmelleştirmek, solunum döngüsünü ve vuruş verimini optimize etmek isteyen yüzücüler için analiz odaklı birebir antrenman seansları.",
                  detail: "Teknik geliştirme"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  whileHover={{ y: -6 }}
                  className="bg-blue-50/50 border border-border/50 p-8 rounded-[2rem] flex flex-col gap-4 group hover:shadow-xl hover:border-primary/20 transition-all"
                >
                  <span className="text-xs font-semibold tracking-widest text-primary uppercase">{item.detail}</span>
                  <h4 className="text-2xl font-serif text-foreground font-medium">{item.audience}</h4>
                  <p className="text-foreground/70 leading-relaxed flex-grow">{item.desc}</p>
                  <a
                    href="https://wa.me/905360684172"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all"
                  >
                    Bilgi Al <span aria-hidden="true">→</span>
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Ders Akışı */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
              className="bg-primary/5 border border-primary/10 rounded-[2rem] p-10 md:p-14 max-w-4xl mx-auto"
            >
              <motion.h3 variants={fadeInUp} className="text-2xl md:text-3xl font-serif text-foreground font-medium mb-10 text-center">
                Tipik Bir Ders Nasıl İşliyor?
              </motion.h3>
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
                {[
                  { step: "1", title: "Değerlendirme", desc: "Seviyenizi ve hedeflerinizi birlikte belirleriz." },
                  { step: "2", title: "Isınma", desc: "Su alışkanlığı ve güvenli giriş teknikleri." },
                  { step: "3", title: "Teknik Çalışması", desc: "Hedefe özel egzersizler ve birebir geri bildirim." },
                  { step: "4", title: "Değerlendirme", desc: "İlerleme takibi ve bir sonraki ders planı." }
                ].map((s, i) => (
                  <motion.div key={i} variants={fadeInUp} className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-serif font-bold text-lg shadow-md">
                      {s.step}
                    </div>
                    <h5 className="font-semibold text-foreground">{s.title}</h5>
                    <p className="text-sm text-foreground/60 leading-relaxed">{s.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="hakkimda" className="py-24 md:py-32 bg-blue-50/30 relative">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
              <motion.div 
                className="lg:w-1/2"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
              >
                <motion.h3 variants={fadeInUp} className="text-sm font-semibold tracking-widest text-primary uppercase mb-3">Antrenörünüzü Tanıyın</motion.h3>
                <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-serif text-foreground font-medium mb-8">
                  Suyu Hissetmek, <br />Öğrenmenin Yarısıdır.
                </motion.h2>
                <motion.p variants={fadeInUp} className="text-lg text-foreground/70 mb-6 leading-relaxed">
                  Ben Atilla Kartal. Yüzme sadece bir spor değil, suyla kurulan bir güven bağıdır. Yılların verdiği deneyimle, öğrencilerimin bu bağı en doğal ve güvenli şekilde kurmasını sağlıyorum.
                </motion.p>
                <motion.p variants={fadeInUp} className="text-lg text-foreground/70 mb-8 leading-relaxed">
                  Toplu derslerin aksine, birebir eğitimde tüm dikkatim sadece sizin veya çocuğunuzun üzerinde olur. Bu sayede öğrenme süreci çok daha hızlı, güvenli ve keyifli ilerler. Kendi havuzunuzun konforunda, sizin hızınıza ve ihtiyaçlarınıza göre şekillenen bir program sunuyorum.
                </motion.p>
                
                <motion.div variants={fadeInUp} className="flex gap-6 pt-4">
                  <a href="https://www.instagram.com/yuzmeatihoca" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm">
                    <FaInstagram size={24} />
                  </a>
                </motion.div>
              </motion.div>

              <motion.div 
                className="lg:w-1/2 relative"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl">
                  <img 
                    src="/ati2.jpeg" 
                    alt="Atilla Kartal Öğretirken" 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="absolute inset-0 border-2 border-primary/20 rounded-[2rem] translate-x-4 translate-y-4 -z-10"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Approach / Methodology */}
        <section id="yaklasim" className="py-24 md:py-32 bg-blue-50/30">
          <div className="container mx-auto px-6">
            <SectionHeading subtitle="Yaklaşımım" title="Neden Birebir Eğitim?" />
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Tam Odaklanma",
                  desc: "Kalabalık grupların aksine, ders boyunca tek odak noktam sizsiniz. Her hareketinizi analiz edip anında düzeltmeler yapıyoruz."
                },
                {
                  title: "Kişiye Özel İlerleme",
                  desc: "Herkesin suyla ilişkisi ve öğrenme hızı farklıdır. Sizin veya çocuğunuzun psikolojisine ve fiziksel yapısına en uygun programı uyguluyoruz."
                },
                {
                  title: "Maksimum Konfor",
                  desc: "Kendi havuzunuzda, kendi belirlediğiniz saatte, yolda vakit kaybetmeden ve başkaları tarafından izlenme endişesi duymadan eğitim alırsınız."
                }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="bg-white p-10 rounded-[2rem] shadow-lg hover:shadow-xl transition-all border border-border/50 group"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-serif font-bold text-xl mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all">
                    {index + 1}
                  </div>
                  <h4 className="text-2xl font-serif text-foreground font-medium mb-4">{item.title}</h4>
                  <p className="text-foreground/70 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Credentials Section */}
        <section id="sertifikalar" className="py-24 md:py-32 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
          <div className="container mx-auto px-6 relative z-10">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="max-w-4xl mx-auto text-center"
            >
              <motion.h3 variants={fadeInUp} className="text-sm font-semibold tracking-widest text-primary-foreground/70 uppercase mb-3">Uzmanlık & Güven</motion.h3>
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-serif font-medium mb-16">Profesyonel Sertifikalar</motion.h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <motion.div variants={fadeInUp} className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 hover:bg-white/15 transition-colors">
                  <div className="h-16 w-16 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M19.6224 10.3954L18.5247 7.7448L20 6L18 4L16.2552 5.47528L13.6046 4.37758L12 2L10.3954 4.37758L7.74472 5.47528L6 4L4 6L5.47528 7.74472L4.37758 10.3954L2 12L4.37758 13.6046L5.47528 16.2553L4 18L6 20L7.74472 18.5247L10.3954 19.6224L12 22L13.6046 19.6224L16.2552 18.5247L18 20L20 18L18.5247 16.2553L19.6224 13.6046L22 12L19.6224 10.3954Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h4 className="text-xl font-medium mb-2">2. Kademe</h4>
                  <p className="text-primary-foreground/80">Yüzme Antrenörü Sertifikası</p>
                </motion.div>
                
                <motion.div variants={fadeInUp} className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 hover:bg-white/15 transition-colors">
                  <div className="h-16 w-16 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 22S20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h4 className="text-xl font-medium mb-2">Gümüş</h4>
                  <p className="text-primary-foreground/80">Cankurtaran Belgesi</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Videos Section */}
        <section id="videolar" className="py-24 md:py-32 bg-white">
          <div className="container mx-auto px-6">
            <SectionHeading subtitle="Eğitimden Kesitler" title="Suda Geçen Zaman" />
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {[
                "https://www.youtube.com/embed/iRu50BNOHtk",
                "https://www.youtube.com/embed/YMcGZBeVH4o"
              ].map((url, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="rounded-[2rem] overflow-hidden shadow-xl aspect-[9/16] bg-black"
                >
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src={url} 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="w-full h-full object-cover"
                  ></iframe>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section id="hizmet-bolgeleri" className="py-24 md:py-32 bg-blue-50/50">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-sm font-semibold tracking-widest text-primary uppercase mb-3"
              >
                Neredeyim?
              </motion.h3>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-5xl font-serif text-foreground font-medium mb-12"
              >
                Hizmet Bölgeleri
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-foreground/70 mb-12"
              >
                İstanbul Anadolu Yakası'nda, kendi havuzunuzun bulunduğu veya sitenizin tesisindeki havuzlarda hizmet vermekteyim.
              </motion.p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Beykoz', 'Kavacık', 'Üsküdar', 'Ümraniye'].map((area, index) => (
                  <motion.div
                    key={area}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + (index * 0.1) }}
                    className="bg-white py-6 rounded-2xl shadow-sm border border-border flex items-center justify-center hover:border-primary/30 hover:shadow-md transition-all"
                  >
                    <span className="font-serif text-lg text-foreground font-medium">{area}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer / Contact */}
      <footer className="bg-foreground text-white py-20 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <h2 className="text-3xl font-serif font-medium mb-6">Özel Yüzme Dersi ile <br/>Suda Özgürleşin.</h2>
              <p className="text-white/60 mb-8 max-w-md">
                Kişiye özel program, profesyonel yaklaşım ve güven veren bir antrenörle yüzme öğrenmek artık çok daha kolay. Hemen iletişime geçin, ders programınızı birlikte planlayalım.
              </p>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/yuzmeatihoca" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-foreground transition-all">
                  <FaInstagram size={20} />
                </a>
                <a href="https://wa.me/905360684172" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all">
                  <FaWhatsapp size={20} />
                </a>
              </div>
            </div>
            
            <div className="flex flex-col justify-center">
              <div className="bg-white/5 rounded-3xl p-8 backdrop-blur-sm border border-white/10">
                <h3 className="text-xl font-medium mb-6">İletişim Bilgileri</h3>
                <ul className="space-y-6">
                  <li>
                    <a href="tel:+905360684172" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        <FaPhone />
                      </div>
                      <div>
                        <p className="text-sm text-white/50 mb-1">Telefon</p>
                        <p className="text-lg font-medium group-hover:text-primary transition-colors">0 536 068 41 72</p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href="https://wa.me/905360684172" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all">
                        <FaWhatsapp size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-white/50 mb-1">WhatsApp</p>
                        <p className="text-lg font-medium group-hover:text-[#25D366] transition-colors">Mesaj Gönderin</p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.instagram.com/yuzmeatihoca" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center group-hover:bg-gradient-to-tr from-yellow-400 to-pink-500 group-hover:text-white transition-all">
                        <FaInstagram size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-white/50 mb-1">Instagram</p>
                        <p className="text-lg font-medium group-hover:text-pink-400 transition-colors">@yuzmeatihoca</p>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
            <p>© {new Date().getFullYear()} Atilla Kartal. Tüm hakları saklıdır.</p>
            <p>birebiryuzmedersi.com</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <motion.a
        href="https://wa.me/905360684172"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile iletişime geçin"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#20bd5a] transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ 
          boxShadow: [
            "0px 0px 0px 0px rgba(37, 211, 102, 0.4)",
            "0px 0px 0px 20px rgba(37, 211, 102, 0)",
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <FaWhatsapp size={32} />
      </motion.a>
    </div>
  );
}
