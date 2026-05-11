'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/components/Navbar';
import VideoModal from '@/components/VideoModal';

gsap.registerPlugin(ScrollTrigger);

const portfolioItems = [
  {
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=85',
    poster: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=85',
    video: 'https://videos.pexels.com/video-files/8089525/8089525-uhd_2732_1440_25fps.mp4',
    tag: 'Corporate',
    duration: '2:34',
    title: 'Brand Storytelling Film',
    description: 'Complete brand narrative for an Alwar-based manufacturer',
    delay: 0,
  },
  {
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=85',
    poster: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=85',
    video: 'https://videos.pexels.com/video-files/8089525/8089525-uhd_2732_1440_25fps.mp4',
    tag: 'Wedding',
    duration: '4:12',
    title: 'Timeless Moments',
    description: 'Cinematic wedding film with drone coverage',
    delay: 0.06,
  },
  {
    image: 'https://images.unsplash.com/photo-1579632652768-6cb9dcf85912?auto=format&fit=crop&w=700&q=85',
    poster: 'https://images.unsplash.com/photo-1579632652768-6cb9dcf85912?auto=format&fit=crop&w=1920&q=85',
    video: 'https://videos.pexels.com/video-files/8089525/8089525-uhd_2732_1440_25fps.mp4',
    tag: 'Commercial',
    duration: '1:45',
    title: 'Product Showcase',
    description: 'High-end product film for an e-commerce brand',
    delay: 0.12,
  },
  {
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=700&q=85',
    poster: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1920&q=85',
    video: 'https://videos.pexels.com/video-files/8089525/8089525-uhd_2732_1440_25fps.mp4',
    tag: 'Aerial',
    duration: '3:08',
    title: 'Drone Cinematography',
    description: 'Breathtaking aerial shots for real estate showcase',
    delay: 0,
  },
  {
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=700&q=85',
    poster: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1920&q=85',
    video: 'https://videos.pexels.com/video-files/8089525/8089525-uhd_2732_1440_25fps.mp4',
    tag: 'Event',
    duration: '5:22',
    title: 'Live Event Coverage',
    description: 'Multi-camera corporate event documentation',
    delay: 0.06,
  },
  {
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=700&q=85',
    poster: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1920&q=85',
    video: 'https://videos.pexels.com/video-files/8089525/8089525-uhd_2732_1440_25fps.mp4',
    tag: 'Portrait',
    duration: '1:20',
    title: 'Editorial Photoshoot',
    description: 'Fashion editorial with cinematic lighting',
    delay: 0.12,
  },
];

const services = [
  { icon: 'fas fa-video', title: 'Commercial Films', desc: 'High-impact advertising and brand films that captivate your audience and drive conversions.' },
  { icon: 'fas fa-building', title: 'Corporate Production', desc: 'Professional corporate videos, training content, and internal communications for businesses.', delay: 0.05 },
  { icon: 'fas fa-heart', title: 'Wedding Cinematography', desc: 'Cinematic wedding films and pre-wedding shoots that preserve your most precious moments.', delay: 0.1 },
  { icon: 'fas fa-plane', title: 'Drone Videography', desc: 'Stunning aerial perspectives for real estate, events, travel, and commercial projects.' },
  { icon: 'fas fa-box-open', title: 'Product Films', desc: 'Showcase your products with cinematic detail — perfect for e-commerce and marketing.', delay: 0.05 },
  { icon: 'fas fa-camera', title: 'Professional Photography', desc: 'Editorial, portrait, event, and commercial photography with artistic precision.', delay: 0.1 },
  { icon: 'fas fa-music', title: 'Music Videos', desc: 'Creative visuals that bring your music to life with style and energy.' },
  { icon: 'fas fa-film', title: 'Documentary', desc: 'Authentic storytelling that informs, inspires, and creates lasting impact.', delay: 0.05 },
  { icon: 'fas fa-home', title: 'Interior & Real Estate', desc: 'Architectural and interior visuals that make spaces look their absolute best.', delay: 0.1 },
];

const team = [
  { name: 'Dinesh Singh', role: 'Director & Founder', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80' },
  { name: 'Anjali Gupta', role: 'Lead Producer', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80', delay: 0.06 },
  { name: 'Vikram Patel', role: 'Cinematographer', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80', delay: 0.12 },
  { name: 'Sneha Reddy', role: 'Editor & Colorist', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=500&q=80', delay: 0.18 },
];

const testimonials = [
  {
    quote: 'Dinja Studio created our brand film and the results were phenomenal. Professional team, stunning visuals, and delivered ahead of schedule. Our social media engagement tripled after the launch.',
    name: 'Rajesh Kumar',
    role: 'CEO, Alwar Industries',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80',
    delay: 0,
  },
  {
    quote: 'Our wedding video was beyond anything we imagined. They captured every emotion perfectly. Truly cinematic and beautiful work that we\'ll cherish forever. Our families were blown away.',
    name: 'Priya Sharma',
    role: 'Wedding Client, Jaipur',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
    delay: 0.08,
  },
  {
    quote: 'The drone footage for our resort was breathtaking. Dinja Studio understands how to make properties look irresistible. Our booking inquiries increased by 40% within a month of publishing.',
    name: 'Amit Mehta',
    role: 'Owner, Heritage Resort Alwar',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
    delay: 0.16,
  },
];

const faqs = [
  { q: 'What is your typical turnaround time?', a: 'Most projects are delivered within 2-3 weeks from the final shoot day. Corporate films and commercial projects may take 3-4 weeks depending on complexity. Wedding films are typically delivered within 4-6 weeks to ensure every moment is perfectly edited.' },
  { q: 'Do you travel outside Alwar for shoots?', a: 'Absolutely. We regularly travel across Rajasthan, Delhi NCR, and nationwide for projects. Travel costs are calculated transparently and included in your quote upfront.' },
  { q: 'What equipment do you use?', a: 'We shoot on cinema-grade cameras including Sony FX6 and Sony A7S III, with professional lighting, gimbals, and DJI drones. Our kit is insured and regularly maintained.' },
  { q: 'How many revisions are included?', a: 'Starter packages include 2 rounds of revisions. Professional and Premium packages include unlimited revisions during the editing phase. We work closely with you until you\'re 100% satisfied.' },
  { q: 'Can I get raw footage?', a: 'Yes. All raw footage is available on request, delivered via a secure cloud drive. We also provide graded selects and the final master in your preferred resolution.' },
];

const clientLogos = [
  { icon: 'fas fa-building', name: 'Alwar Industries', delay: 0 },
  { icon: 'fas fa-hotel', name: 'Heritage Resort', delay: 0.05 },
  { icon: 'fas fa-shopping-bag', name: 'Jaipur Crafts', delay: 0.1 },
  { icon: 'fas fa-graduation-cap', name: 'Alwar University', delay: 0.15 },
  { icon: 'fas fa-heartbeat', name: 'MediCare Hospital', delay: 0.2 },
  { icon: 'fas fa-utensils', name: 'Royal Palace Hotel', delay: 0.25 },
];

export default function HomePage() {
  const [preloaderHidden, setPreloaderHidden] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [portfolioVideo, setPortfolioVideo] = useState({ src: '', poster: '' });
  const [activeFaq, setActiveFaq] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const preloaderFillRef = useRef<HTMLDivElement>(null);

  const showToastMsg = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }, []);

  const openPortfolio = useCallback((src: string, poster: string) => {
    setPortfolioVideo({ src, poster });
    setPortfolioOpen(true);
  }, []);

  // Preloader
  useEffect(() => {
    const fill = preloaderFillRef.current;
    if (!fill) return;
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 25;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
      }
      fill.style.width = `${progress}%`;
    }, 200);

    const onLoad = () => {
      clearInterval(interval);
      fill.style.width = '100%';
      setTimeout(() => setPreloaderHidden(true), 600);
    };
    window.addEventListener('load', onLoad);
    return () => {
      clearInterval(interval);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      const tl = gsap.timeline();
      tl.fromTo('#heroVideo', { scale: 1.12 }, { scale: 1, duration: 2.5, ease: 'power2.out' }, 0)
        .fromTo('.hero-overlay', { opacity: 0 }, { opacity: 1, duration: 1.5, ease: 'power2.out' }, 0)
        .add(() => document.getElementById('heroClip')?.classList.add('loaded'), 0.2);

      const heroTl = gsap.timeline({ delay: 0.5 });
      heroTl.fromTo('.hero-accent-line', { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.8, ease: 'expo.out' })
        .fromTo('#hero .section-label', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        .fromTo('#hero h1', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.5')
        .fromTo('#hero h1 + p', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.6')
        .fromTo('#hero .btn-primary', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .fromTo('#hero .btn-outline', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.5')
        .fromTo('.hero-badge', { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' }, '-=0.8')
        .fromTo('.scroll-indicator', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3');

      // Parallax video on scroll
      gsap.to('#heroVideo', {
        scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom top', scrub: true },
        y: 150,
        ease: 'none',
      });

      // Scroll reveals
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
        const d = parseFloat(el.dataset.delay || '0');
        gsap.fromTo(el, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: d,
          scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' },
        });
      });

      // Stats counter
      gsap.utils.toArray<HTMLElement>('.stat-number').forEach((stat) => {
        const txt = stat.textContent?.trim() || '';
        const num = parseInt(txt);
        const suffix = txt.includes('%') ? '%' : '+';
        if (!isNaN(num)) {
          ScrollTrigger.create({
            trigger: stat,
            start: 'top 90%',
            once: true,
            onEnter: () => {
              gsap.fromTo(stat, { textContent: '0' }, {
                textContent: num,
                duration: 2,
                ease: 'power2.out',
                snap: { textContent: 1 },
                onUpdate() {
                  stat.textContent = Math.round(parseFloat(stat.textContent || '0')) + suffix;
                },
              });
            },
          });
        }
      });
    });

    return () => ctx.revert();
  }, []);

  // Magnetic cursor
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e: MouseEvent) => {
      gsap.to(cursor, { x: e.clientX - 10, y: e.clientY - 10, duration: 0.3, ease: 'power2.out' });
    };
    const elements = document.querySelectorAll('a, button, .portfolio-card, .service-card, .hamburger, input, select, textarea');
    const onEnter = () => gsap.to(cursor, { scale: 2.5, duration: 0.3 });
    const onLeave = () => gsap.to(cursor, { scale: 1, duration: 0.3 });
    elements.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });
    document.addEventListener('mousemove', onMove);
    return () => {
      document.removeEventListener('mousemove', onMove);
      elements.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Preloader */}
      {!preloaderHidden && (
        <div id="preloader">
          <div className="preloader-logo"><img src="/logo.png" alt="Dinja Studio" className="h-16 w-auto brightness-0 invert" /></div>
          <div className="preloader-bar">
            <div className="preloader-bar-fill" ref={preloaderFillRef}></div>
          </div>
          <div className="preloader-text">Loading Experience</div>
        </div>
      )}

      {/* Custom cursor */}
      <div id="cursor" ref={cursorRef}></div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 px-6 py-3.5 rounded-xl z-50 text-sm font-semibold shadow-2xl bg-slate-900 text-white">
          <i className="fas fa-check-circle text-emerald-400 mr-2"></i> {toast}
        </div>
      )}

      <Navbar />

      {/* Hero */}
      <section id="hero" className="relative w-full h-screen min-h-[700px] overflow-hidden bg-slate-900 flex items-center justify-center">
        <div className="hero-clip" id="heroClip">
          <video autoPlay muted loop playsInline id="heroVideo" className="hero-video" poster="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1920&q=80">
            <source src="https://videos.pexels.com/video-files/8089525/8089525-uhd_2732_1440_25fps.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay"></div>
          <div className="hero-bottom-fade"></div>
        </div>

        <div className="absolute top-28 right-8 lg:right-16 z-10 hidden md:block reveal">
          <div className="hero-badge">
            <div className="text-2xl font-bold text-white">12+</div>
            <div className="text-[10px] text-slate-300 uppercase tracking-widest mt-0.5">Years</div>
          </div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 w-full text-center">
          <div className="hero-accent-line mx-auto mb-8 reveal"></div>
          <p className="section-label text-orange-400 mb-5 reveal hero-text-shadow tracking-[0.25em]">Professional Video Production</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[1.02] tracking-tight mb-8 reveal hero-text-shadow hero-gradient-text">
            We Create Videos<br />That Get Results
          </h1>
          <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-12 reveal hero-text-shadow">
            Corporate films, commercials, weddings, and aerial cinematography — produced with precision from our studio in Alwar, Rajasthan.
          </p>
          <div className="flex flex-wrap justify-center gap-5 reveal">
            <button onClick={() => setShowreelOpen(true)} className="btn-primary btn-glow">
              <i className="fas fa-play text-xs"></i> Watch Showreel
            </button>
            <a href="#contact" className="btn-outline btn-glow-outline">Get a Free Quote</a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 reveal">
          <span className="text-[10px] text-slate-400 tracking-[0.3em] uppercase">Scroll to explore</span>
          <div className="scroll-indicator">
            <div className="scroll-dot"></div>
          </div>
        </div>
      </section>

      {/* Trusted By / Ticker */}
      <div className="bg-slate-50 border-y border-slate-200 overflow-hidden py-4">
        <div className="flex whitespace-nowrap animate-marquee">
          <span className="text-sm text-slate-400 font-medium tracking-wide mx-8">Commercial Films</span>
          <span className="text-orange-500">&#8226;</span>
          <span className="text-sm text-slate-400 font-medium tracking-wide mx-8">Corporate Production</span>
          <span className="text-orange-500">&#8226;</span>
          <span className="text-sm text-slate-400 font-medium tracking-wide mx-8">Wedding Cinematography</span>
          <span className="text-orange-500">&#8226;</span>
          <span className="text-sm text-slate-400 font-medium tracking-wide mx-8">Drone Videography</span>
          <span className="text-orange-500">&#8226;</span>
          <span className="text-sm text-slate-400 font-medium tracking-wide mx-8">Documentary Filmmaking</span>
          <span className="text-orange-500">&#8226;</span>
          <span className="text-sm text-slate-400 font-medium tracking-wide mx-8">Professional Photography</span>
          <span className="text-orange-500">&#8226;</span>
          <span className="text-sm text-slate-400 font-medium tracking-wide mx-8">Music Videos</span>
          <span className="text-orange-500">&#8226;</span>
          <span className="text-sm text-slate-400 font-medium tracking-wide mx-8">Event Coverage</span>
          <span className="text-orange-500">&#8226;</span>
          <span className="text-sm text-slate-400 font-medium tracking-wide mx-8">Commercial Films</span>
          <span className="text-orange-500">&#8226;</span>
          <span className="text-sm text-slate-400 font-medium tracking-wide mx-8">Corporate Production</span>
          <span className="text-orange-500">&#8226;</span>
          <span className="text-sm text-slate-400 font-medium tracking-wide mx-8">Wedding Cinematography</span>
          <span className="text-orange-500">&#8226;</span>
          <span className="text-sm text-slate-400 font-medium tracking-wide mx-8">Drone Videography</span>
          <span className="text-orange-500">&#8226;</span>
        </div>
      </div>

      {/* About */}
      <section id="about" className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <p className="section-label mb-4">About Us</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
                A Studio Built on<br /><span className="text-orange-500">Passion & Precision</span>
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg mb-6">
                Dinja Studio is a full-service video production company based in Alwar, Rajasthan. We partner with brands, couples, and businesses to create visually compelling stories that leave a lasting impact.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                From high-end corporate films and product showcases to emotionally charged wedding cinematography and breathtaking drone footage — we bring technical excellence and creative vision to every project.
              </p>
              <div className="flex flex-wrap gap-8">
                <div>
                  <p className="text-3xl font-bold text-slate-900 stat-number">500+</p>
                  <p className="text-sm text-slate-500 mt-1">Projects Delivered</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-900 stat-number">12+</p>
                  <p className="text-sm text-slate-500 mt-1">Years Experience</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-900 stat-number">98%</p>
                  <p className="text-sm text-slate-500 mt-1">Client Satisfaction</p>
                </div>
              </div>
            </div>
            <div className="reveal">
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=85" alt="Cinematography" className="w-full rounded-2xl shadow-2xl shadow-slate-200/50" />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-500 rounded-2xl -z-10 hidden lg:block"></div>
                <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-sky-200 rounded-2xl -z-10 hidden lg:block"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 md:py-24 lg:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <p className="section-label mb-4">What We Do</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-4">
              Complete Production<br />Services
            </h2>
            <p className="text-slate-600 text-lg">From concept to final delivery, we handle every step of the production process.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div key={i} className="service-card reveal" data-delay={s.delay || 0}>
                <div className="service-icon"><i className={s.icon}></i></div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="work" className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 reveal">
            <div>
              <p className="section-label mb-4">Selected Work</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">Projects We&apos;re Proud Of</h2>
            </div>
            <a href="#contact" className="mt-4 md:mt-0 text-orange-600 font-semibold text-sm hover:text-orange-700 transition inline-flex items-center gap-2">
              Start Your Project <i className="fas fa-arrow-right text-xs"></i>
            </a>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {portfolioItems.map((item) => (
              <div
                key={item.tag + item.title}
                className="portfolio-card reveal"
                data-delay={item.delay}
                onClick={() => openPortfolio(item.video, item.poster)}
              >
                <img src={item.image} alt={item.tag} />
                <div className="overlay-top">
                  <span className="portfolio-tag">{item.tag}</span>
                  <span className="portfolio-duration"><i className="far fa-clock"></i> {item.duration}</span>
                </div>
                <div className="play-btn">
                  <div className="play-btn-circle"><i className="fas fa-play"></i></div>
                </div>
                <div className="overlay">
                  <h3 className="text-white font-bold text-lg">{item.title}</h3>
                  <p className="text-slate-300 text-xs mt-1 opacity-70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-16 md:py-24 lg:py-32 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <p className="section-label text-orange-400 mb-4">How We Work</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">Our Production Process</h2>
            <p className="text-slate-400 text-lg">A proven workflow that ensures every project is delivered on time and exceeds expectations.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', desc: 'We start by understanding your goals, audience, and vision through detailed consultation.' },
              { step: '02', title: 'Pre-Production', desc: 'Scripting, storyboarding, location scouting, and scheduling — everything planned to perfection.', delay: 0.08 },
              { step: '03', title: 'Production', desc: 'Professional filming with cinema-grade equipment, experienced crew, and creative direction.', delay: 0.16 },
              { step: '04', title: 'Post & Delivery', desc: 'Editing, color grading, sound design, and final delivery in your preferred format.', delay: 0.24 },
            ].map((p) => (
              <div key={p.step} className="reveal" data-delay={p.delay || 0}>
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-400 text-xl font-bold mb-4">{p.step}</div>
                <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-[0.2em] mb-10 reveal">Trusted by brands across Rajasthan</p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
            {clientLogos.map((c) => (
              <div key={c.name} className="client-logo reveal" data-delay={c.delay}>
                <i className={c.icon}></i> {c.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <p className="section-label mb-4">The Crew</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">Meet the Storytellers</h2>
            <p className="text-slate-600 text-lg mt-4">Passionate creatives who bring your vision to life.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((t) => (
              <div key={t.name} className="team-card reveal" data-delay={t.delay || 0}>
                <img src={t.image} alt={t.name} />
                <div className="team-info">
                  <div className="team-name">{t.name}</div>
                  <div className="team-role">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 md:py-24 lg:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <p className="section-label mb-4">Investment</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">Packages That Fit Your Vision</h2>
            <p className="text-slate-600 text-lg mt-4">Transparent pricing. No hidden fees. Every package includes professional color grading and sound design.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="pricing-card reveal">
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">Starter</p>
              <div className="pricing-price mb-2">&#8377;25,000<span>/project</span></div>
              <p className="text-slate-500 text-sm mb-6">Perfect for small businesses and social content.</p>
              <div className="border-t border-slate-100 pt-6 mb-8">
                {['Up to 2-minute final film', '1 filming location', 'Basic color grading', '2 rounds of revisions', 'Music & sound design'].map((f) => (
                  <div key={f} className="pricing-feature"><i className="fas fa-check"></i> {f}</div>
                ))}
              </div>
              <a href="#contact" className="btn-primary w-full justify-center">Get Started</a>
            </div>
            <div className="pricing-card featured reveal" data-delay={0.08}>
              <p className="text-sm font-semibold text-orange-600 uppercase tracking-wide mb-4">Professional</p>
              <div className="pricing-price mb-2">&#8377;55,000<span>/project</span></div>
              <p className="text-slate-500 text-sm mb-6">Our most popular choice for brands and events.</p>
              <div className="border-t border-slate-100 pt-6 mb-8">
                {['Up to 5-minute final film', 'Up to 3 filming locations', 'Advanced color grading', 'Unlimited revisions', 'Drone footage included', '2 social media cuts'].map((f) => (
                  <div key={f} className="pricing-feature"><i className="fas fa-check"></i> {f}</div>
                ))}
              </div>
              <a href="#contact" className="btn-primary w-full justify-center bg-orange-500 hover:bg-orange-600">Get Started</a>
            </div>
            <div className="pricing-card reveal" data-delay={0.16}>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">Premium</p>
              <div className="pricing-price mb-2">&#8377;1,20,000<span>/project</span></div>
              <p className="text-slate-500 text-sm mb-6">Full-scale production for major campaigns.</p>
              <div className="border-t border-slate-100 pt-6 mb-8">
                {['Up to 10-minute final film', 'Unlimited locations', 'Cinema-grade color', 'Dedicated producer', 'Full aerial coverage', '5 social cuts + stills'].map((f) => (
                  <div key={f} className="pricing-feature"><i className="fas fa-check"></i> {f}</div>
                ))}
              </div>
              <a href="#contact" className="btn-primary w-full justify-center">Contact Us</a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 lg:py-32 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <p className="section-label mb-4">FAQ</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">Common Questions</h2>
          </div>
          <div className="reveal">
            {faqs.map((faq, i) => (
              <div key={i} className={`faq-item ${activeFaq === i ? 'active' : ''}`}>
                <button className="faq-question" onClick={() => setActiveFaq(activeFaq === i ? -1 : i)}>
                  {faq.q} <i className="fas fa-chevron-down"></i>
                </button>
                <div className="faq-answer">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 lg:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <p className="section-label mb-4">Testimonials</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">Words From Our Clients</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="testimonial-card-premium reveal" data-delay={t.delay}>
                <span className="testimonial-quote-mark">&ldquo;</span>
                <div className="flex text-orange-400 text-sm mb-5">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-star"></i>
                  ))}
                </div>
                <p className="text-slate-700 leading-relaxed mb-6 text-[0.95rem]">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-orange-500">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center reveal">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Create Something Amazing?</h2>
          <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">Let&apos;s discuss your project and bring your vision to life with professional video production.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://wa.me/917597676766" target="_blank" className="btn-white" rel="noopener noreferrer">
              <i className="fab fa-whatsapp"></i> Chat on WhatsApp
            </a>
            <a href="#contact" className="btn-outline border-white/30 text-white hover:bg-white/10">Send an Inquiry</a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="reveal">
              <p className="section-label mb-4">Get In Touch</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">Let&apos;s Discuss Your Project</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-10">
                Tell us what you need and we&apos;ll get back to you within 24 hours with a tailored proposal and quote.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500 flex-shrink-0"><i className="fas fa-phone-alt"></i></div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Phone</p>
                    <a href="tel:+917597676766" className="text-slate-600 hover:text-orange-600 transition">+91 75976 76766</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500 flex-shrink-0"><i className="fas fa-envelope"></i></div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Email</p>
                    <a href="mailto:dinesh@dinja.studio" className="text-slate-600 hover:text-orange-600 transition">dinesh@dinja.studio</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500 flex-shrink-0"><i className="fas fa-map-marker-alt"></i></div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Studio Address</p>
                    <p className="text-slate-600">Khasra No - 1727, Near Power House<br />Malakhera, Alwar, Rajasthan - 301001</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="reveal" data-delay={0.15}>
              <form
                className="bg-slate-50 rounded-2xl p-8 border border-slate-100"
                onSubmit={(e) => {
                  e.preventDefault();
                  showToastMsg("Message sent! We'll be in touch soon.");
                  (e.target as HTMLFormElement).reset();
                }}
              >
                <div className="grid md:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">Name</label>
                    <input type="text" placeholder="Your name" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">Email</label>
                    <input type="email" placeholder="you@company.com" className="input-field" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">Phone</label>
                    <input type="tel" placeholder="+91 ..." className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">Service</label>
                    <select className="input-field">
                      <option value="">Select a service</option>
                      <option>Commercial Film</option>
                      <option>Corporate Video</option>
                      <option>Wedding Cinematography</option>
                      <option>Drone Videography</option>
                      <option>Product Film</option>
                      <option>Photography</option>
                      <option>Music Video</option>
                      <option>Event Coverage</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="mb-5">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">Project Details</label>
                  <textarea rows={4} placeholder="Tell us about your project, timeline, and budget..." className="input-field resize-none"></textarea>
                </div>
                <button type="submit" className="btn-primary w-full justify-center text-base py-3.5">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-20 reveal">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">Stay in the Frame</h3>
            <p className="text-slate-400 mb-8">Get behind-the-scenes updates, production tips, and exclusive offers.</p>
            <form
              className="flex flex-col sm:flex-row gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                showToastMsg('Subscribed! Welcome to the crew.');
                (e.target as HTMLFormElement).reset();
              }}
            >
              <input type="email" placeholder="your@email.com" className="newsletter-input flex-1" required />
              <button type="submit" className="btn-primary whitespace-nowrap">Subscribe</button>
            </form>
          </div>
          <div className="grid md:grid-cols-4 gap-10 mb-16">
            <div className="md:col-span-2">
              <a href="#" className="inline-block mb-4"><img src="/logo.png" alt="Dinja Studio" className="h-12 w-auto brightness-0 invert" /></a>
              <p className="text-slate-400 leading-relaxed max-w-sm mb-6">Professional video production and photography studio based in Alwar, Rajasthan. Creating visuals that connect, engage, and inspire.</p>
              <div className="flex gap-3">
                {['fab fa-instagram', 'fab fa-youtube', 'fab fa-facebook', 'fab fa-linkedin'].map((icon) => (
                  <a key={icon} href="#" className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:bg-orange-500 hover:text-white transition">
                    <i className={icon}></i>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wide">Explore</h4>
              <ul className="space-y-3">
                <li><a href="#about" className="text-slate-400 hover:text-orange-400 transition text-sm">About Us</a></li>
                <li><a href="#services" className="text-slate-400 hover:text-orange-400 transition text-sm">Services</a></li>
                <li><a href="#work" className="text-slate-400 hover:text-orange-400 transition text-sm">Portfolio</a></li>
                <li><a href="#contact" className="text-slate-400 hover:text-orange-400 transition text-sm">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wide">Get in Touch</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-3"><i className="fas fa-phone text-orange-400 mt-0.5 text-xs"></i> +91 75976 76766</li>
                <li className="flex items-start gap-3"><i className="fas fa-envelope text-orange-400 mt-0.5 text-xs"></i> dinesh@dinja.studio</li>
                <li className="flex items-start gap-3"><i className="fas fa-map-marker-alt text-orange-400 mt-0.5 text-xs"></i> Khasra No - 1727, Near Power House, Malakhera, Alwar-301001</li>
              </ul>
              <a href="https://wa.me/917597676766" target="_blank" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition text-sm font-medium mt-5" rel="noopener noreferrer">
                <i className="fab fa-whatsapp"></i> Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">&copy; 2024 Dinja Studio. All rights reserved.</p>
            <p className="text-slate-600 text-xs">Crafted with passion in Alwar, Rajasthan</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <VideoModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
        src="https://videos.pexels.com/video-files/8089525/8089525-uhd_2732_1440_25fps.mp4"
        poster="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1920&q=80"
      />
      <VideoModal
        isOpen={portfolioOpen}
        onClose={() => setPortfolioOpen(false)}
        src={portfolioVideo.src}
        poster={portfolioVideo.poster}
      />
    </>
  );
}
