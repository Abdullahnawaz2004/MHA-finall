/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import emailjs from '@emailjs/browser';
import LogoLoader from './LogoLoader';


// ─── EmailJS Configuration ───────────────────────────────────────────────────
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState, useEffect, useRef, FormEvent, useCallback, useMemo, memo } from 'react';
import { createPortal } from 'react-dom';
import { BrowserRouter, Routes, Route, Link, NavLink, useLocation, useSearchParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence, useInView, animate, useMotionValue, useScroll, useMotionValueEvent } from 'motion/react';
import {
  Shield,
  MapPin,
  Mail,
  Phone,
  Globe,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Settings,
  Truck,
  Zap,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Plus,
  Search,
  ArrowRight,
  Factory,
  Target,
  Box,
  Activity,
  Grid,
  PenTool,
  Cpu,
  FileText,
  Layers,
  Tag,
  FlaskConical,
  Crosshair,
  HeartPulse,
  Siren,
  Backpack
} from 'lucide-react';

// ─── SEO Hook ─────────────────────────────────────────────────────────────────
// Dynamically injects page-specific meta tags into <head> on every route change.
// No external library required — uses native DOM APIs.
interface SEOProps {
  title: string;
  description: string;
  keywords: string;
  ogImage?: string;
  canonical?: string;
}

const useSEO = ({ title, description, keywords, ogImage = '/hero-1.webp', canonical }: SEOProps) => {
  useEffect(() => {
    // Title
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        const [attrName, attrVal] = selector.replace(/\[|\]|"/g, ' ').trim().split(/\s+/);
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      (el as any)[attr] = value;
    };

    // Standard
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[name="keywords"]', 'content', keywords);
    // OG
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:image"]', 'content', ogImage);
    // Twitter
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]', 'content', ogImage);
    // Canonical
    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
      link.href = canonical;
    }
  }, [title, description, keywords, ogImage, canonical]);
};
// ─────────────────────────────────────────────────────────────────────────────

// --- Shared Utilities ---
const handleGlobalNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
  const element = document.getElementById(id.replace('#', ''));
  if (element && (window.location.pathname === '/' || window.location.pathname === '')) {
    e.preventDefault();
    const offset = 80;
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - offset;
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
  }
};

// Static data outside component — avoids re-creating on every render
const GALLERY_IMAGES = [
  { src: '/backpack.png', name: 'APEX TACTICAL BACKPACK', sku: 'MHA-BP-01', type: 'Load Bearing' },
  { src: '/military-uniform.png', name: 'G3 COMBAT UNIFORM', sku: 'MHA-CU-22', type: 'Protection' },
  { src: '/police.png', name: 'V3 STRIKE CARRIER', sku: 'MHA-VC-05', type: 'Ballistic' },
  { src: '/headwear.png', name: 'CORE OPERATOR CAP', sku: 'MHA-HW-09', type: 'Apparel' },
  { src: '/6.png', name: 'UTILITY POUCH SYSTEM', sku: 'MHA-UP-14', type: 'Modular' },
];

const ImageMarquee = memo(() => {
  const images = GALLERY_IMAGES;

  const [index, setIndex] = useState(0);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [images.length]);

  // Throttle mousemove to one update per animation frame for buttery smoothness
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return;
    if (rafRef.current) return; // already scheduled
    rafRef.current = requestAnimationFrame(() => {
      if (!containerRef.current) { rafRef.current = null; return; }
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      mouseX.set((x - 0.5) * 40);
      mouseY.set((y - 0.5) * 40);
      setCoords({ x: Math.floor(x * 1000), y: Math.floor(y * 1000) });
      rafRef.current = null;
    });
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="bg-forge-black py-20 relative z-20 overflow-hidden border-y border-white/5 h-[600px] md:h-[850px] flex items-center justify-center cursor-crosshair group/gallery"
    >
      {/* Dynamic Background Atmosphere with Parallax */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.12 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            style={{
              backgroundImage: `url(${images[index].src})`,
              x: mouseX,
              y: mouseY,
            }}
            className="absolute inset-0 bg-cover bg-center grayscale blur-3xl scale-125"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black" />
        <motion.div
          style={{ x: mouseX, y: mouseY }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.08)_0%,transparent_70%)]"
        />
      </div>

      {/* Technical HUD Overlays */}
      <div className="absolute top-10 left-10 z-20 pointer-events-none">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-amber-fire animate-pulse" />
            <span className="font-mono text-[9px] tracking-[0.4em] text-white/40 uppercase">Tracking System Active</span>
          </div>
          <div className="font-mono text-[9px] text-amber-fire/60 tracking-widest uppercase">
            X:{coords.x} Y:{coords.y}
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 z-20 pointer-events-none text-right">
        <div className="font-mono text-[8px] text-white/20 uppercase tracking-[0.5em] mb-2">Internal Diagnostics</div>
        <div className="flex gap-1 justify-end">
          {[1, 2, 3, 4].map(i => (
            <motion.div
              key={i}
              animate={{ height: [4, 12, 4] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="w-[1px] bg-amber-fire/40"
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex flex-col items-center">
        <div className="relative w-full max-w-4xl h-[450px] md:h-[650px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95, rotateY: 15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 1.05, rotateY: -15 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <div className="relative group">
                {/* HUD Corners with dynamic glow */}
                <div className="absolute -top-12 -left-12 w-24 h-24 border-t-2 border-l-2 border-amber-fire/20 group-hover:border-amber-fire transition-all duration-700" />
                <div className="absolute -bottom-12 -right-12 w-24 h-24 border-b-2 border-r-2 border-amber-fire/20 group-hover:border-amber-fire transition-all duration-700" />

                {/* Scanning Line Effect */}
                <motion.div
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 w-full h-[1px] bg-amber-fire/40 blur-[2px] z-20 pointer-events-none"
                />

                <motion.img
                  src={images[index].src}
                  alt={images[index].name}
                  style={{ x: useMotionValue(0), y: useMotionValue(0), rotateX: useMotionValue(0), rotateY: useMotionValue(0) }}
                  whileHover={{ scale: 1.05 }}
                  className="h-[400px] md:h-[600px] w-auto object-contain drop-shadow-[0_0_80px_rgba(255,106,0,0.25)] transform-gpu relative z-10"
                />
              </div>

              {/* Product Info HUD refined */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="mt-16 text-center"
              >
                <div className="flex items-center justify-center gap-6 mb-4">
                  <div className="h-[1px] w-12 bg-white/5" />
                  <span className="font-mono text-[11px] tracking-[0.6em] text-amber-fire uppercase font-bold">{images[index].sku}</span>
                  <div className="h-[1px] w-12 bg-white/5" />
                </div>
                <h3 className="text-4xl md:text-6xl font-display uppercase tracking-tighter text-white-pure leading-none">
                  {images[index].name.split(' ').map((w, i) => (
                    <span key={i} className={i === 1 ? "text-amber-fire" : ""}>{w} </span>
                  ))}
                </h3>
                <p className="mt-4 font-mono text-[9px] tracking-[0.4em] text-steel-gray uppercase">Classification: {images[index].type}</p>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Technical Pagination */}
        <div className="flex gap-6 mt-16">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className="group relative flex flex-col items-center"
            >
              <div className={`h-[2px] transition-all duration-700 ${index === i ? 'w-20 bg-amber-fire' : 'w-8 bg-white/10 group-hover:bg-amber-fire/40'}`} />
              <span className={`mt-2 font-mono text-[8px] transition-opacity duration-500 ${index === i ? 'opacity-100 text-amber-fire' : 'opacity-0'}`}>
                0{i + 1}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
});

const RouteScrollReset = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsVisible(latest > 500);
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 md:bottom-12 md:right-12 z-[100] w-12 h-12 md:w-16 md:h-16 bg-amber-fire text-forge-black flex items-center justify-center group hover:shadow-[0_0_40px_rgba(255,106,0,0.5)] transition-all duration-500 overflow-hidden"
        >
          {/* Scanning line effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-700" />

          <div className="absolute inset-1 border border-forge-black/20" />
          <ChevronRight className="-rotate-90 group-hover:-translate-y-1 transition-transform relative z-10" size={24} strokeWidth={3} />

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-forge-black/40" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-forge-black/40" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const ScrambledText = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    let ctr = 0;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+{}|:<>?";
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < ctr) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      ctr += 1;
      if (ctr >= text.length + 1) {
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayText}</span>;
};

const BinaryStream = ({ left, delay, duration }: { left: number, delay: number, duration: number, key?: any }) => {
  const [stream, setStream] = useState<string[]>([]);

  useEffect(() => {
    const chars = ["0", "1", "[", "]", "X", "Y"];
    setStream(Array.from({ length: 12 }, () => chars[Math.floor(Math.random() * chars.length)]));
    const interval = setInterval(() => {
      setStream(prev => [chars[Math.floor(Math.random() * chars.length)], ...prev.slice(0, 11)]);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="absolute top-0 flex flex-col font-mono text-[9px] text-amber-fire font-bold leading-none tracking-widest opacity-20"
      style={{ left: `${left}%` }}
      initial={{ y: "-100%" }}
      animate={{ y: "110%" }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: "linear"
      }}
    >
      {stream.map((char, index) => (
        <span
          key={index}
          style={{ opacity: 1 - index * 0.08 }}
        >
          {char}
        </span>
      ))}
    </motion.div>
  );
};

const BinaryRain = () => {
  const columns = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: 8 + i * 8,
      delay: Math.random() * 2,
      duration: Math.random() * 2 + 2.5,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {columns.map((col) => (
        <BinaryStream key={col.id} left={col.left} delay={col.delay} duration={col.duration} />
      ))}
    </div>
  );
};

const FlyingDove = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      className="relative w-32 h-32 flex items-center justify-center"
    >
      {/* Soft background glow */}
      <div className="absolute inset-0 bg-amber-fire/5 blur-2xl rounded-full scale-75 animate-pulse" />

      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-amber-fire fill-current drop-shadow-[0_0_15px_rgba(255,106,0,0.4)]"
      >
        <motion.g
          animate={{ y: [-2, 2, -2] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Left Wing Flapping */}
          <motion.path
            animate={{
              d: [
                "M 50 50 C 40 30, 20 15, 10 30 C 20 45, 45 50, 50 50", // Up
                "M 50 50 C 35 48, 15 48, 5 50 C 15 52, 45 52, 50 50",   // Flat/Mid
                "M 50 50 C 40 70, 20 85, 10 70 C 20 55, 45 50, 50 50", // Down
                "M 50 50 C 35 48, 15 48, 5 50 C 15 52, 45 52, 50 50",   // Flat/Mid
                "M 50 50 C 40 30, 20 15, 10 30 C 20 45, 45 50, 50 50"  // Up
              ]
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Right Wing Flapping */}
          <motion.path
            animate={{
              d: [
                "M 50 50 C 60 30, 80 15, 90 30 C 80 45, 55 50, 50 50", // Up
                "M 50 50 C 65 48, 85 48, 95 50 C 85 52, 55 52, 50 50",   // Flat/Mid
                "M 50 50 C 60 70, 80 85, 90 70 C 80 55, 55 50, 50 50", // Down
                "M 50 50 C 65 48, 85 48, 95 50 C 85 52, 55 52, 50 50",   // Flat/Mid
                "M 50 50 C 60 30, 80 15, 90 30 C 80 45, 55 50, 50 50"  // Up
              ]
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Body & Head */}
          <path d="M 50 30 C 53 30, 55 35, 52 45 C 53 55, 55 65, 50 75 C 45 65, 47 55, 48 45 C 45 35, 47 30, 50 30" />

          {/* Tail feathers */}
          <path d="M 48 73 L 42 88 L 58 88 L 52 73 Z" />
        </motion.g>
      </svg>
    </motion.div>
  );
};

const GearLoader = ({ setIsLoading }: { setIsLoading: (loading: boolean) => void, key?: React.Key }) => {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'done'>('closed');

  useEffect(() => {
    document.body.style.overflow = "hidden";
    
    // Phase 1: Keep gates closed for boot sequence, then start opening
    const t1 = setTimeout(() => {
      setPhase('opening');
    }, 2000);

    // Phase 2: Complete the animation and clean up loader
    const t2 = setTimeout(() => {
      setPhase('done');
      setIsLoading(false);
      document.body.style.overflow = "auto";
    }, 3500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = "auto";
    };
  }, [setIsLoading]);

  if (phase === 'done') return null;

  // Ultra-premium ease-in-out curve for buttery transitions
  const SILKY_EASE = [0.87, 0, 0.13, 1];

  return (
    <div className="fixed inset-0 z-[9999] flex pointer-events-none overflow-hidden select-none">
      
      {/* ── Left Gate ── */}
      <motion.div
        initial={{ x: "0%" }}
        animate={phase === 'opening' ? { x: "-100%" } : { x: "0%" }}
        transition={{ duration: 1.4, ease: SILKY_EASE }}
        className="absolute top-0 left-0 w-1/2 h-full bg-forge-black pointer-events-auto border-r border-amber-fire/10 overflow-hidden"
        style={{
          boxShadow: 'inset -20px 0 40px rgba(0,0,0,0.8)',
          willChange: 'transform'
        }}
      >
        {/* Grid dots background */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] [background-size:20px_20px]" />

        {/* Grain Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />

        {/* Slow-moving smoke clouds */}
        <motion.div
          animate={{
            x: [-15, 15, -15],
            y: [-10, 10, -10],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_40%_30%,rgba(255,106,0,0.06),transparent_65%)] blur-[40px]"
        />
        <motion.div
          animate={{
            x: [15, -15, 15],
            y: [10, -10, 10],
            scale: [1.05, 1, 1.05],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_60%_70%,rgba(255,106,0,0.04),transparent_65%)] blur-[45px]"
        />

        {/* Floating glowing sparks */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-amber-fire"
            style={{
              left: `${15 + i * 14}%`,
              bottom: `${10 + (i % 3) * 15}%`,
              boxShadow: '0 0 6px #ff6a00, 0 0 12px #ff6a00',
            }}
            animate={{
              y: [0, -400],
              x: [0, (i % 2 === 0 ? 15 : -15)],
              opacity: [0, 0.7, 0],
              scale: [0.7, 1.1, 0.7],
            }}
            transition={{
              duration: 3.5 + (i % 3),
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut",
            }}
          />
        ))}
        
        {/* Seam line glow */}
        <motion.div 
          animate={phase === 'opening' ? { opacity: 0 } : { opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-transparent via-amber-fire to-transparent shadow-[0_0_8px_#ff6a00]"
        />
      </motion.div>

      {/* ── Right Gate ── */}
      <motion.div
        initial={{ x: "0%" }}
        animate={phase === 'opening' ? { x: "100%" } : { x: "0%" }}
        transition={{ duration: 1.4, ease: SILKY_EASE }}
        className="absolute top-0 right-0 w-1/2 h-full bg-forge-black pointer-events-auto border-l border-amber-fire/10 overflow-hidden"
        style={{
          boxShadow: 'inset 20px 0 40px rgba(0,0,0,0.8)',
          willChange: 'transform'
        }}
      >
        {/* Grid dots background */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] [background-size:20px_20px]" />

        {/* Grain Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />

        {/* Slow-moving smoke clouds */}
        <motion.div
          animate={{
            x: [15, -15, 15],
            y: [-10, 10, -10],
            scale: [1.05, 1, 1.05],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,106,0,0.05),transparent_65%)] blur-[40px]"
        />
        <motion.div
          animate={{
            x: [-15, 15, -15],
            y: [10, -10, 10],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,106,0,0.05),transparent_65%)] blur-[45px]"
        />

        {/* Floating glowing sparks */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-amber-fire"
            style={{
              right: `${15 + i * 14}%`,
              bottom: `${15 + (i % 3) * 12}%`,
              boxShadow: '0 0 6px #ff6a00, 0 0 12px #ff6a00',
            }}
            animate={{
              y: [0, -420],
              x: [0, (i % 2 === 0 ? -12 : 12)],
              opacity: [0, 0.7, 0],
              scale: [0.7, 1.1, 0.7],
            }}
            transition={{
              duration: 3.2 + (i % 3) * 0.8,
              repeat: Infinity,
              delay: i * 0.4 + 0.2,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Seam line glow */}
        <motion.div 
          animate={phase === 'opening' ? { opacity: 0 } : { opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-transparent via-amber-fire to-transparent shadow-[0_0_8px_#ff6a00]"
        />
      </motion.div>

      {/* ── Right-Swiping Circle Ring HUD ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={
            phase === 'opening' 
              ? { x: "100vw", opacity: 0, scale: 0.85 } 
              : { opacity: 1, scale: 1, x: 0 }
          }
          transition={{
            opacity: { duration: 0.8, ease: "easeOut" },
            scale: { duration: 0.8, ease: "easeOut" },
            x: { duration: 1.3, ease: SILKY_EASE, delay: 0.05 },
            default: { duration: 1.3 }
          }}
          className="relative w-[340px] h-[340px] flex items-center justify-center"
          style={{ willChange: 'transform' }}
        >
          {/* Outer rotating dashed ring */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border border-dashed border-amber-fire/30 rounded-full"
          />
          {/* Inner counter-rotating dashed ring */}
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-6 border border-dashed border-white/10 rounded-full"
          />
          {/* Middle double-line accent ring */}
          <div className="absolute inset-12 border border-double border-amber-fire/15 rounded-full" />
        </motion.div>
      </div>

      {/* ── Left-Swiping Centered Logo ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={
            phase === 'opening' 
              ? { x: "-100vw", opacity: 0, scale: 0.85 } 
              : { opacity: 1, scale: 1, y: 0 }
          }
          transition={{
            opacity: { duration: 0.8, ease: "easeOut" },
            scale: { duration: 0.8, ease: "easeOut" },
            x: { duration: 1.3, ease: SILKY_EASE, delay: 0.05 },
            default: { duration: 1.3 }
          }}
          className="relative flex flex-col items-center gap-6"
          style={{ willChange: 'transform' }}
        >
          <div className="relative p-6">
            <div className="absolute inset-0 bg-amber-fire/5 blur-3xl rounded-full animate-pulse" />
            <img
              src="/logo.png"
              alt="MHA Tactical"
              className="w-[280px] h-auto object-contain relative z-10 drop-shadow-[0_0_30px_rgba(255,106,0,0.4)]"
            />
          </div>

        </motion.div>
      </div>

    </div>
  );
};








const MagneticButton = memo(({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current || rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      if (!ref.current) { rafRef.current = null; return; }
      const { clientX, clientY } = e;
      const { left, top, width, height } = ref.current.getBoundingClientRect();
      const x = (clientX - (left + width / 2)) * 0.35;
      const y = (clientY - (top + height / 2)) * 0.35;
      setPosition({ x, y });
      rafRef.current = null;
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    setPosition({ x: 0, y: 0 });
  }, []);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
});

const PREMIUM_EASE = [0.16, 1, 0.3, 1];

const SectionReveal = memo(({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: PREMIUM_EASE }}
      className="transform-gpu"
    >
      {children}
    </motion.div>
  );
});

const SlideIn = ({
  children,
  from = "left",
  delay = 0,
  className = "",
  onLoad = false,
}: {
  children: React.ReactNode;
  from?: "left" | "right" | "top" | "bottom";
  delay?: number;
  className?: string;
  onLoad?: boolean;
  [key: string]: any;
}) => {
  const xOffset = from === "left" ? -60 : from === "right" ? 60 : 0;
  const yOffset = from === "top" ? -40 : from === "bottom" ? 40 : 0;
  const sharedProps = {
    initial: { opacity: 0, x: xOffset, y: yOffset },
    transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] },
    className: `${className} transform-gpu`,
  };

  if (onLoad) {
    return (
      <motion.div {...sharedProps} animate={{ opacity: 1, x: 0, y: 0 }}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      {...sharedProps}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      {children}
    </motion.div>
  );
};






// Uses motion's built-in scroll tracking — zero JS scroll listeners, GPU smooth
const ScrollProgress = memo(() => {
  const { scrollYProgress } = useScroll();
  return (
    <div className="fixed top-0 left-0 w-full h-[3px] z-[10002] bg-white/5">
      <motion.div
        className="h-full bg-amber-fire shadow-[0_0_8px_rgba(255,106,0,0.6)] origin-left"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
});

const TRUST_TICKER_ITEMS = [
  "PRIVATE LABELING & OEM SERVICES",
  "MIL-SPEC MANUFACTURING", "YOUR TENDER & CONTRACTOR MANUFACTURER",
  "24/7 OPERATIONAL SUPPORT", "GLOBAL LOGISTICS NETWORK",
  "PRECISION ENGINEERED GEAR"
];

const TrustTicker = memo(() => {
  return (
    <div className="flex h-full items-center overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee-fast">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex gap-12 items-center px-6">
            {TRUST_TICKER_ITEMS.map((item, idx) => (
              <span key={idx} className="text-[10px] font-mono font-bold tracking-[0.2em] text-forge-black uppercase flex items-center gap-4">
                <Shield size={10} /> {item}
              </span>
            ))}
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee-fast {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-fast {
          animation: marquee-fast 40s linear infinite;
          will-change: transform;
        }
      `}</style>
    </div>
  );
});

const Navbar = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { scrollY } = useScroll();
  const lastY = useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    // Show if scrolling up or at the very top
    if (latest < lastY.current || latest <= 20) {
      setIsVisible(true);
    }
    // Hide if scrolling down more than 10px
    else if (latest > lastY.current + 10) {
      setIsVisible(false);
    }

    lastY.current = latest;
    setIsScrolled(latest > 50);
  });

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Memoized so the array reference is stable across re-renders
  const navItems = useMemo(() => {
    if (isPakistan) {
      return [
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '#contact' },
      ];
    }
    return [
      { name: 'Home', path: '/' },
      { name: 'Capabilities', path: '/capabilities' },
      { name: 'Services', path: '/process' },
      { name: 'Blogs', path: '/blog' },
      { name: 'OEM', path: '/oem' },
      { name: 'About', path: '/about' },
      { name: 'Contact', path: '/contact' },
    ];
  }, [isPakistan]);


  return (
    <motion.nav
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.5, ease: PREMIUM_EASE }}
      className={`fixed top-0 left-0 w-full z-[1000] transition-colors duration-500 ${isScrolled ? 'bg-forge-black border-b border-amber-fire/20' : 'bg-transparent'}`}
    >
      {/* Ticker - Only shows at the very top */}
      <motion.div
        initial={false}
        animate={{ height: isScrolled ? 0 : 48, opacity: isScrolled ? 0 : 1 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="overflow-hidden bg-amber-fire"
      >
        <TrustTicker />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4 group">
          <img
            src="/logo.png"
            alt="MHA Logo"
            className="h-12 w-auto object-contain group-hover:opacity-80 transition-opacity"
            style={{ imageRendering: 'auto' }}
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => {
            const isHashLink = item.path.includes('#');
            const isActive = isHashLink
              ? (location.pathname === '/' && location.hash === item.path.substring(item.path.indexOf('#')))
              : (location.pathname === item.path || (location.pathname === '/' && item.path === '/'));

            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={(e) => { handleGlobalNavClick(e, item.path); setIsMenuOpen(false); }}
                className={`font-sans text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 relative py-2 group ${isActive
                  ? 'text-amber-fire'
                  : 'text-steel-gray hover:text-white-pure'
                  }`}
              >
                {item.name}
                {/* Underline Indicator */}
                <motion.div
                  className="absolute bottom-0 left-0 h-[1.5px] bg-amber-fire"
                  initial={false}
                  animate={{
                    width: isActive ? '100%' : '0%',
                    opacity: isActive ? 1 : 0
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
                {/* Subtle Hover Underline */}
                {!isActive && (
                  <div className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-white/20 group-hover:w-full transition-all duration-500" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          {!isPakistan && (
            <MagneticButton>
              <Link to="/quote" className="hidden sm:inline-flex btn-industrial px-6 py-2 text-sm">
                <span>GET QUOTE</span>
              </Link>
            </MagneticButton>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden w-12 h-12 flex items-center justify-center text-amber-fire border border-amber-fire/20 rounded-full"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-forge-black border-b border-amber-fire/20 overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-6">
              {navItems.map((item) => {
                const isHashLink = item.path.includes('#');
                const isActive = isHashLink
                  ? (location.pathname === '/' && location.hash === item.path.substring(item.path.indexOf('#')))
                  : (location.pathname === item.path || (location.pathname === '/' && item.path === '/'));

                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={(e) => { handleGlobalNavClick(e, item.path); setIsMenuOpen(false); }}
                    className={`font-display text-4xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? 'text-amber-fire pl-4 border-l-2 border-amber-fire' : 'text-white-pure hover:text-amber-fire'
                      }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              {!isPakistan && (
                <Link to="/quote" className="btn-industrial text-center py-4 mt-4" onClick={() => setIsMenuOpen(false)}>
                  <span>GET QUOTE</span>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const ScrambleText = ({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) => {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap">
          {word.split("").map((char, charIndex) => (
            <motion.span
              key={charIndex}
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: delay + (wordIndex * 2 + charIndex) * 0.03,
                duration: 0.4,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
          {/* Space after word */}
          {wordIndex < words.length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </span>
  );
};

// Smooth cubic-bezier easing — feels silky and premium
const SLIDE_EASE = PREMIUM_EASE;

const Hero = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const direction = useRef(1); // 1 = forward (right→left), -1 = backward (left→right)

  const heroSlides = [
    {
      heading: "WITH MORE THAN TWENTY YEARS OF EXPERTISE",
      highlight: "EXPERTISE",
      subtext: "SPECIALIZING IN OEM PRODUCTION OF TACTICAL MILITARY AND LAW ENFORCEMENT EQUIPMENT AND GARMENTS.",
      img: "/h-1.webp"
    },
    {
      heading: "PROFESSIONAL DESIGN SERVICES",
      highlight: "DESIGN",
      subtext: "YOUR TRUSTED PARTNER FOR TACTICAL, OUTDOOR, AND EMS EQUIPMENT (OEM & ODM)",
      img: "/h-2.webp"
    },
    {
      heading: "TAILORED DESIGNS AND SPECIFICATIONS FOR PROFESSIONALS",
      highlight: "TAILORED",
      subtext: "SHARE YOUR CONCEPTS & ARTWORK OUR SKILLED DESIGN TEAM IS READY TO ASSIST YOU",
      img: "/h-3.webp"
    },
    {
      heading: "CAMOUFLAGE PATTERNS AND COLOR OPTIONS",
      highlight: "CAMOUFLAGE",
      subtext: "WE PROVIDE AN EXTENSIVE SELECTION TO MEET YOUR REQUIREMENTS. OUR EXPERT DESIGN TEAM IS AVAILABLE TO SUPPORT YOUR NEEDS.",
      img: "/h-4.webp"
    },
    {
      heading: "PRIVATE LABEL OEM & ODM MANUFACTURING FOR TACTICAL PROFESSIONALS",
      highlight: "PRIVATE LABEL",
      subtext: "From concept development to final production, we manufacture high-performance tactical equipment, medical bags, uniforms, and law enforcement gear for brands worldwide.",
      img: "/h-5.webp"
    }
  ];

  const nextSlide = () => {
    direction.current = 1;
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };
  const prevSlide = () => {
    direction.current = -1;
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  useEffect(() => {
    // Preload hero images in the background
    heroSlides.forEach((slide) => {
      const img = new Image();
      img.src = slide.img;
    });
  }, []);

  // Directional slide offsets (px) — positive = from right, negative = from left
  const SLIDE_PX = 100;
  const enterX = direction.current * SLIDE_PX;
  const exitX = direction.current * -SLIDE_PX;

  const getSlideAnimation = (index: number) => {
    switch (index % 4) {
      case 0: return { initial: { scale: 1.1, x: 0, y: 0 }, animate: { scale: 1, x: 0, y: 0 } };
      case 1: return { initial: { scale: 1, x: 50, y: 0 }, animate: { scale: 1, x: 0, y: 0 } };
      case 2: return { initial: { scale: 0.95, x: 0, y: 0 }, animate: { scale: 1, x: 0, y: 0 } };
      case 3: return { initial: { scale: 1.05, x: 0, y: 30 }, animate: { scale: 1, x: 0, y: 0 } };
      default: return { initial: { opacity: 0 }, animate: { opacity: 1 } };
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-48 md:pt-24 pb-20 bg-forge-black">
      {/* Background Slideshow — cross-fade with unique animations per slide */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, ...getSlideAnimation(currentSlide).initial }}
            animate={{ opacity: 1, ...getSlideAnimation(currentSlide).animate }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.5, ease: PREMIUM_EASE }}
            className="absolute inset-0 w-full h-full transform-gpu will-change-transform"
          >
            <img
              src={heroSlides[currentSlide].img}
              className="w-full h-full object-cover sm:object-center max-sm:object-right"
              alt="Hero Background"
              decoding="async"
            />
          </motion.div>
        </AnimatePresence>
        {/* Optimized brightness overlay */}
        <div className="absolute inset-0 bg-forge-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black/70 via-transparent to-forge-black/80" />
      </div>

      <div className="relative z-20 text-left px-6 sm:px-16 max-w-7xl mx-auto w-full overflow-hidden">
        {/* Tactical Grid */}
        <div className="absolute inset-[-100px] bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_50%_50%_at_20%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="mb-8 sm:mb-12 min-h-[260px] sm:min-h-[340px] md:min-h-[320px] flex flex-col justify-end">
          {/* Text slides in from the enter direction, exits to the opposite */}
          <AnimatePresence mode="wait" custom={direction.current}>
            <motion.div
              key={currentSlide}
              custom={direction.current}
              initial={{ x: enterX, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: exitX, opacity: 0 }}
              transition={{ duration: 0.65, ease: SLIDE_EASE }}
            >
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-display leading-[1.1] mb-8 uppercase max-w-5xl">
                {(() => {
                  const slide = heroSlides[currentSlide];
                  const hw = slide.highlight;
                  const idx = slide.heading.indexOf(hw);
                  if (idx === -1) return <ScrambleText text={slide.heading} />;
                  const before = slide.heading.slice(0, idx);
                  const after = slide.heading.slice(idx + hw.length);
                  return (
                    <>
                      {before && <ScrambleText text={before} />}
                      <span className="text-amber-fire drop-shadow-[0_0_20px_rgba(255,106,0,0.7)]">
                        <ScrambleText text={hw} />
                      </span>
                      {after && <ScrambleText text={after} />}
                    </>
                  );
                })()}
              </h1>
              <div className="flex flex-wrap gap-x-2 mb-12 max-w-3xl">
                {heroSlides[currentSlide].subtext.split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.05, duration: 0.4 }}
                    className="font-mono text-white-pure font-bold text-sm md:text-lg tracking-widest uppercase"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
          <SlideIn from="left" delay={0.5} onLoad>
            <div className="flex flex-col sm:flex-row items-start justify-start gap-8">
              {isPakistan ? (
                <MagneticButton>
                  <a href="#contact" onClick={(e) => handleGlobalNavClick(e, '#contact')} className="btn-industrial px-12 py-4 group">
                    <span className="flex items-center gap-3">
                      CONTACT US <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </span>
                  </a>
                </MagneticButton>
              ) : (
                <>
                  <MagneticButton>
                    <Link to="/contact" className="btn-industrial px-12 py-4 group">
                      <span className="flex items-center gap-3">
                        REQUEST CATALOGUE <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                      </span>
                    </Link>
                  </MagneticButton>
                  <MagneticButton>
                    <Link to="?quote=open" className="btn-industrial !bg-transparent border border-amber-fire/40 text-amber-fire hover:!bg-amber-fire/10 backdrop-blur-sm transition-all">
                      <span>GET QUOTE</span>
                    </Link>
                  </MagneticButton>
                </>
              )}
            </div>
          </SlideIn>

          {/* Slider Controls */}
          <div className="flex items-center gap-8 relative z-30">
            <div className="flex gap-2">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-8 md:w-12 h-[2px] transition-all duration-500 ${i === currentSlide ? "bg-amber-fire w-12 md:w-20 shadow-[0_0_10px_rgba(255,106,0,0.8)]" : "bg-white/20"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const MARQUEE_ITEMS = [
  "PLATE CARRIERS", "TACTICAL VESTS", "BACKPACKS", "HOLSTERS",
  "TACTICAL BELTS", "HOLDALLS", "OEM MANUFACTURING", "GLOBAL SHIPPING"
];

const Marquee = memo(() => {
  return (
    <div className="bg-brand-accent py-1 relative z-20 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex gap-12 items-center">
            {MARQUEE_ITEMS.map((item, idx) => (
              <span key={idx} className="marquee-item text-brand-black/90">
                {item} <span className="opacity-30">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
          will-change: transform;
        }
      `}</style>
    </div>
  );
});



const Counter = memo(({ value, duration = 2 }: { value: string, duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  // once:true — no re-animation on scroll back, avoids repeated animate() calls
  const isInView = useInView(ref, { once: true });
  const numericValue = useMemo(() => parseInt(value.replace(/[^0-9]/g, '')), [value]);
  const hasPlus = value.includes('+');
  const hasPercent = value.includes('%');
  const hasComma = value.includes(',');

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, numericValue, {
        duration: duration,
        onUpdate: (latest) => setCount(Math.floor(latest)),
      });
      return () => controls.stop();
    }
  }, [isInView, numericValue, duration]);

  const formattedValue = useMemo(() => hasComma ? count.toLocaleString() : count.toString(), [count, hasComma]);

  return (
    <span ref={ref}>
      {formattedValue}
      {hasPercent ? '%' : ''}
      {hasPlus ? (value.includes(' +') ? ' +' : '+') : ''}
    </span>
  );
});

const StatsForge = () => {
  const stats = [
    { label: "ANNUAL PRODUCTION", value: "100,000", suffix: "+" },
    { label: "NUMBER OF EMPLOYEES", value: "450", suffix: "+" },
    { label: "WORKING SPACE AREA", value: "5,574", suffix: "" },
    { label: "SATISFIED CUSTOMERS", value: "2,000", suffix: " +" },
  ];

  return (
    <section id="capabilities" className="bg-forge-black relative z-20 border-t border-amber-fire/20 diagonal-cut-bottom py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12">
        {stats.map((stat, i) => (
          <SlideIn key={i} from={i % 2 === 0 ? "left" : "right"} delay={i * 0.1}>
            <div className="text-center group py-4 transition-all duration-500 transform-gpu">
              <div className="font-display text-5xl md:text-7xl text-amber-fire mb-3 flex items-center justify-center animate-glow">
                <Counter value={stat.value} />
                <span className="text-3xl ml-1">{stat.suffix}</span>
              </div>
              <span className="font-mono text-[10px] tracking-[0.3em] text-steel-gray/60 uppercase">{stat.label}</span>
            </div>
          </SlideIn>
        ))}
      </div>
    </section>
  );
};



const _MissionVision = () => {
  const slides = [
    {
      subheader: "OUR VISION",
      title: "LEADERSHIP",
      text: "To be the global benchmark for tactical innovation, providing a complete range of gear that empowers the modern warrior through superior production and reliability.",
      img: "/banner-2.png"
    },
    {
      subheader: "OUR MISSION",
      title: "PROTECTION",
      text: "To design and manufacture elite-level tactical gear that enhances personal safety and performance, ensuring reliability in every mission-critical scenario.",
      img: "/banner-1.png"
    }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative min-h-[70vh] lg:min-h-[85vh] bg-brand-black overflow-hidden flex items-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].img}
            alt={slides[current].title}
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/60 to-transparent"></div>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >


            <h2 className="stencil-text text-4xl sm:text-7xl lg:text-9xl mb-6 sm:mb-8 text-text-primary leading-tight sm:leading-none drop-shadow-2xl">
              {slides[current].title}
            </h2>

            <p className="text-text-primary/90 text-sm sm:text-xl lg:text-2xl leading-relaxed font-medium max-w-xl">
              {slides[current].text}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Aesthetic Slide Indicators */}
      <div className="absolute bottom-12 right-12 z-20 flex gap-6">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="group relative flex items-center justify-center p-2"
          >
            <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${i === current ? 'bg-brand-accent scale-150' : 'bg-text-primary/20 hover:bg-text-primary/50'}`} />
            {i === current && (
              <motion.div
                layoutId="dot-outline-mv"
                className="absolute -inset-0.5 border border-brand-accent rounded-full"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};







const WhyChooseUs = () => {
  const points = [
    {
      title: "Professional Design Services",
      desc: "Our expert design team is available to support your needs with precision and creativity.",
      icon: <PenTool size={24} />
    },
    {
      title: "In-House Production",
      desc: "MHA Tactical in-house production ensures top-tier tactical and military gear, crafted with precision and advanced technology. Our commitment to quality guarantees gear that meets the toughest industry standards.",
      icon: <Cpu size={24} />
    },
    {
      title: "Metal Hardware",
      desc: "A wide array of clips, fasteners, and buckles engineered for durability in extreme conditions.",
      icon: <Shield size={24} />
    },
    {
      title: "Submit Your Draft",
      desc: "We provide optimal solutions tailored to your requirements. Share your vision and we'll build it.",
      icon: <FileText size={24} />
    },
    {
      title: "Premium Materials",
      desc: "High-quality, durable materials for top-tier tactical and OEM products, ensuring long-lasting performance.",
      icon: <Layers size={24} />
    },
    {
      title: "Global Logistics",
      desc: "Efficient shipping and delivery systems to ensure your gear reaches you wherever the mission is.",
      icon: <Globe size={24} />
    }
  ];

  return (
    <section className="bg-forge-black py-16 md:py-24 relative overflow-hidden border-y border-white/5">
      {/* Background Graphic */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,#fff_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <SlideIn from="bottom">
            <h2 className="text-6xl md:text-8xl font-display uppercase leading-none tracking-tighter mb-8">
              WHY <span className="text-amber-fire animate-glow">CHOOSE US?</span>
            </h2>
            <div className="h-[2px] w-24 bg-amber-fire mx-auto mb-8" />
            <p className="font-sans text-steel-gray text-lg max-w-2xl font-light leading-relaxed">
              Combining decades of industrial expertise with cutting-edge manufacturing to deliver uncompromising tactical equipment tailored to your mission.
            </p>
          </SlideIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {points.map((point, i) => (
            <SlideIn key={i} from="bottom" delay={i * 0.1} className="h-full">
              <div className="group h-full p-8 md:p-10 bg-steel-dark/10 border border-white/5 hover:border-amber-fire/30 transition-all duration-500 relative overflow-hidden industrial-border">
                {/* Hover Glow */}
                <div className="absolute -inset-1 bg-gradient-to-br from-amber-fire/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-14 h-14 rounded bg-steel-dark flex items-center justify-center text-amber-fire border border-amber-fire/10 group-hover:bg-amber-fire group-hover:text-forge-black transition-all duration-500 shadow-[0_0_20px_rgba(255,106,0,0.1)] mb-8">
                    {point.icon}
                  </div>

                  <h3 className="text-xl md:text-2xl font-medium mb-4 tracking-wider group-hover:text-amber-fire transition-colors duration-300">
                    {point.title}
                  </h3>

                  <p className="font-sans text-steel-gray text-sm md:text-base leading-relaxed font-light opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                    {point.desc}
                  </p>

                  {/* Decorative corner marker */}
                  <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/5 group-hover:border-amber-fire/20 transition-colors" />
                </div>
              </div>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCards = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  const services = [
    {
      title: "Tactical & Military Gear",
      desc: "High-performance operational equipment designed for the most demanding mission environments. Engineered for durability, ergonomics, and mission success.",
      icon: <Crosshair size={40} />,
      bgImg: "/Tactical & Military Gear.png"
    },
    {
      title: "Military Medical Gear",
      desc: "Precision-engineered medical solutions for field trauma and emergency response. Built to withstand extreme conditions while ensuring rapid accessibility.",
      icon: <HeartPulse size={40} />,
      bgImg: "/military-med-11.png"
    },
    {
      title: "Police & Law Enforcement Gear",
      desc: "Comprehensive specialized gear for urban operations and public safety. Combining advanced protection with maximum operational mobility.",
      icon: <Siren size={40} />,
      bgImg: "/c-888.webp"
    },
    {
      title: "Tactical Accessories",
      desc: "Essential combat support accessories designed for climate protection and high operational readiness.",
      icon: <Backpack size={40} />,
      bgImg: "/headwear.png"
    }
  ];

  return (
    <section id="services" className="bg-steel-dark pt-24 pb-10 md:py-32 diagonal-cut-top diagonal-cut-bottom relative overflow-hidden">
      {/* Graphic Enhancement: Technical Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:32px_32px] opacity-60" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col mb-12 md:mb-24 gap-8">
          <SlideIn from="left">
            <div className="pt-4 md:pt-0 max-w-2xl">
              <h2 className="text-4xl md:text-7xl leading-tight mb-6 md:mb-8">FEATURED <span className="text-amber-fire animate-glow">CATEGORIES.</span></h2>
              <p className="font-sans text-steel-gray text-base md:text-lg font-light leading-relaxed">
                All manufacturing is performed in-house using heavy-duty industrial machinery, ensuring zero-tolerance precision.
              </p>
            </div>
          </SlideIn>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, i) => (
            <SlideIn
              key={i}
              from={i % 2 === 0 ? "left" : "right"}
              delay={i * 0.15}
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-forge-black border border-steel-gray/10 p-8 relative overflow-hidden group industrial-border h-full"
              >
                {/* Background Image with dark overlay */}
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                  <img
                    src={service.bgImg}
                    alt=""
                    className="w-full h-full object-cover opacity-[0.45] group-hover:opacity-[0.75] group-hover:scale-110 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/75 to-forge-black/15" />
                </div>

                <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-10">
                  <div className="absolute top-[-50%] left-[-100%] w-[50%] h-[200%] bg-amber-fire/10 rotate-45 transition-transform duration-700 group-hover:translate-x-[500%]" />
                </div>

                <div className="relative z-20 h-full flex flex-col">
                  <div className="text-amber-fire mb-6 transform transition-transform group-hover:scale-125 group-hover:rotate-12 duration-500">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl mb-4 tracking-tight group-hover:text-amber-fire transition-colors">{service.title}</h3>
                  <p className="font-sans text-steel-gray mb-8 text-sm font-light leading-relaxed">
                    {service.desc}
                  </p>
                  <div className="flex items-center gap-6 mt-auto">
                    {isPakistan ? (
                      <a href="#contact" onClick={(e) => handleGlobalNavClick(e, '#contact')} className="font-mono text-[10px] text-amber-fire flex items-center gap-2 group-hover:gap-4 transition-all">
                        ENQUIRE <ChevronRight size={14} />
                      </a>
                    ) : (
                      <Link to="/quote" className="font-mono text-[10px] text-amber-fire flex items-center gap-2 group-hover:gap-4 transition-all">
                        ENQUIRE <ChevronRight size={14} />
                      </Link>
                    )}
                    {isPakistan ? (
                      <a href="#contact" onClick={(e) => handleGlobalNavClick(e, '#contact')} className="font-mono text-[10px] bg-amber-fire text-forge-black px-3 py-1.5 font-bold flex items-center gap-2 hover:bg-white transition-all">
                        REQUEST CATALOG <ChevronRight size={14} />
                      </a>
                    ) : (
                      <Link to="/contact" className="font-mono text-[10px] bg-amber-fire text-forge-black px-3 py-1.5 font-bold flex items-center gap-2 hover:bg-white transition-all">
                        REQUEST CATALOG <ChevronRight size={14} />
                      </Link>
                    )}
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-1 bg-amber-fire transition-all duration-500 group-hover:w-full shadow-[0_0_15px_rgba(255,106,0,0.8)] z-20" />
              </motion.div>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
};
const RevolvingStrip = ({ items, onSelect, activeIndex, setActiveIndex, titlePrefix = "", isPaused = false }: any) => {
  const [cardWidth, setCardWidth] = useState(360);
  const GAP = 24;
  const x = useMotionValue(0);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setCardWidth(window.innerWidth - 40);
      else if (window.innerWidth < 1024) setCardWidth(340);
      else setCardWidth(360);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const SLOT = cardWidth + GAP;

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((current: number) => (current + 1) % items.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [items.length, isPaused, setActiveIndex]);

  useEffect(() => {
    // Asynchronously preload all featured product images in background memory cache
    items.forEach((item: any) => {
      if (item.img) {
        const img = new Image();
        img.src = item.img;
      }
    });
  }, [items]);

  const handleDragEnd = (event: any, info: any) => {
    const threshold = 50;
    if (info.offset.x < -threshold) {
      setActiveIndex((prev: number) => Math.min(prev + 1, items.length - 1));
    } else if (info.offset.x > threshold) {
      setActiveIndex((prev: number) => Math.max(prev - 1, 0));
    }
  };

  return (
    <div className="relative overflow-hidden py-6 md:py-12 select-none touch-pan-y">
      <div className="hidden md:block absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-forge-black to-transparent z-10 pointer-events-none" />
      <div className="hidden md:block absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-forge-black to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex cursor-grab active:cursor-grabbing transform-gpu"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={handleDragEnd}
        animate={{ x: `calc(50% - ${activeIndex * SLOT + cardWidth / 2}px)` }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 25,
          mass: 0.8,
          restDelta: 0.001
        }}
        style={{ gap: GAP }}
      >
        {items.map((item: any, i: number) => {
          const isActive = i === activeIndex;
          const isNear = Math.abs(i - activeIndex) === 1;

          return (
            <motion.div
              key={item.name + i}
              onClick={() => setActiveIndex(i)}
              animate={{
                scale: isActive ? 1.02 : 0.9,
                opacity: isActive ? 1 : 0.4,
                y: isActive ? (window.innerWidth < 640 ? -5 : -10) : 0,
              }}
              transition={{
                duration: 0.5,
                ease: "easeOut"
              }}
              className="flex-shrink-0 relative"
              style={{ width: cardWidth }}
            >
              {/* Card Container */}
              <div className={`relative z-10 bg-steel-dark flex flex-col h-[500px] sm:h-[580px] overflow-hidden border transition-all duration-500 rounded-sm transform-gpu ${isActive ? 'border-amber-fire shadow-[0_0_15px_rgba(255,106,0,0.1)]' : 'border-white/5'
                }`}>
                <div className="relative h-[340px] sm:h-[420px] bg-white overflow-hidden pointer-events-none">
                  {/* Backdrop Glow for Active Product & Hover State */}
                  <div className={`absolute inset-0 bg-[radial-gradient(circle,rgba(255,115,0,0.15)_0%,transparent_70%)] transition-opacity duration-700 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'}`} />

                  <motion.img
                    src={item.img}
                    alt={item.name}
                    loading={isActive || isNear ? "eager" : "lazy"}
                    fetchPriority={isActive ? "high" : "auto"}
                    decoding="async"
                    animate={{
                      scale: isActive ? (item.baseScale || 1) * 1.05 : (item.baseScale || 1),
                      opacity: isActive ? 1 : 0.9,
                      y: item.yOffset || 0
                    }}
                    className="w-full h-full object-contain p-2 relative z-10"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-steel-dark via-transparent to-transparent z-20" />

                  {isActive && (
                    <motion.div
                      layoutId="activeGlow"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-fire shadow-[0_0_8px_rgba(255,106,0,0.5)] z-30"
                    />
                  )}
                </div>

                <div className="flex flex-col flex-1 p-4 sm:p-5 justify-between">
                  <div>
                    <h3 className="font-display text-sm sm:text-base leading-tight mb-1 sm:mb-2 uppercase text-white-pure line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="font-sans text-steel-gray text-[10px] sm:text-xs leading-relaxed mb-2 line-clamp-2">
                      {item.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <div className="flex flex-col">
                      <span className="font-mono text-[8px] text-amber-fire/40 uppercase tracking-widest">Specifications</span>
                      <span className="font-mono text-[9px] text-steel-gray uppercase">{item.material || 'Tactical Grade'}</span>
                    </div>
                    {onSelect ? (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onSelect(item);
                          setActiveIndex(i);
                        }}
                        className={`group/btn flex items-center gap-2 font-mono text-[8px] sm:text-[9px] uppercase tracking-widest px-4 py-2 border transition-all duration-300 ${isActive
                          ? 'bg-amber-fire text-forge-black border-amber-fire font-bold hover:shadow-[0_0_15px_rgba(255,106,0,0.2)]'
                          : 'border-white/10 text-steel-gray hover:text-white-pure hover:border-amber-fire/50'
                          }`}
                      >
                        {typeof titlePrefix === 'function' ? titlePrefix(item) : (titlePrefix || 'ENQUIRY')}
                        <ChevronRight size={10} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    ) : (
                      <Link
                        to={`/contact`}
                        className={`group/btn flex items-center gap-2 font-mono text-[8px] sm:text-[9px] uppercase tracking-widest px-4 py-2 border transition-all duration-300 ${isActive
                          ? 'bg-amber-fire text-forge-black border-amber-fire font-bold hover:shadow-[0_0_15px_rgba(255,106,0,0.2)]'
                          : 'border-white/10 text-steel-gray hover:text-white-pure hover:border-amber-fire/50'
                          }`}
                      >
                        {typeof titlePrefix === 'function' ? titlePrefix(item) : (titlePrefix || 'ENQUIRY')}
                        <ChevronRight size={10} className="group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>


            </motion.div>
          );
        })}
      </motion.div>

      <div className="flex items-center justify-center gap-3 mt-12">
        {items.map((_: any, i: number) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`transition-all duration-500 rounded-full ${i === activeIndex ? 'w-10 h-1.5 bg-amber-fire shadow-[0_0_10px_rgba(255,106,0,0.5)]' : 'w-1.5 h-1.5 bg-steel-gray/30 hover:bg-steel-gray/50'
              }`}
          />
        ))}
      </div>
    </div>
  );
};

const ProductTable = () => {
  const [activeMainIndex, setActiveMainIndex] = useState(0);

  const mainCategories = [
    {
      id: "tactical-military-gear",
      name: "MHA Phantom Plate Carrier",
      desc: "Advanced, low-profile tactical plate carrier engineered for maximum protection and mobility. Features heavy-duty load-bearing MOLLE webbing, quick-release buckles, and breathable 3D mesh padding for armor plates.",
      cat: "GEAR",
      img: "/n15.png",
      material: "1000D CORDURA", moq: "VARIES", lead: "14-21 DAYS"
    },
    {
      id: "tactical-belts-holsters",
      name: "MHA PHANTOM™ Elite Plate Carrier",
      desc: "Sleek, low-profile tactical plate carrier with integrated quick-release buckles and MOLLE load-bearing support.",
      cat: "GEAR",
      img: "/pp-12-.png",
      material: "KINETIC POLYMER", moq: "100", lead: "14-21 DAYS"
    },
    {
      id: "molle-pouches-attachments",
      name: "MHA PREDATOR™ Combat Carrier System",
      desc: "Heavy-duty tactical combat carrier system offering modular attachment options and maximum torso protection.",
      cat: "GEAR",
      img: "/pp-13-.png",
      material: "1000D CORDURA", moq: "200", lead: "10 DAYS"
    },
    {
      id: "trauma-response-kits",
      name: "MHA SENTINEL™ Modular Plate Carrier",
      desc: "Premium modular plate carrier system designed for optimal load distribution and heavy operational deployment.",
      cat: "MEDICAL",
      img: "/pp-14-.png",
      material: "TCCC GRADE", moq: "50", lead: "12 DAYS"
    },
    {
      id: "digital-camo-plate-carrier",
      name: "MHA FUSION™ Woodland Digital Combat Carrier",
      desc: "Heavy-duty combat vest in digital green camo with integrated mag pouches and quick-release modular attachment options.",
      cat: "GEAR",
      img: "/pp-17.png",
      material: "1000D CORDURA", moq: "50", lead: "15 DAYS"
    },
    {
      id: "rescue-plate-carrier",
      name: "MHA FIRST RESPONDER Plate Carrier",
      desc: "High-visibility tactical plate carrier designed for emergency rescue operations, civilian defense, or tactical medics.",
      cat: "GEAR",
      img: "/pp-19.png",
      material: "1000D CORDURA", moq: "50", lead: "14 DAYS"
    },
    {
      id: "coyote-brown-plate-carrier",
      name: "MHA Mission Ready Plate Carrier",
      desc: "Professional plate carrier in tactical coyote brown featuring integrated magazine pockets and heavy-duty load webbing.",
      cat: "GEAR",
      img: "/pp-21.png",
      material: "1000D CORDURA", moq: "50", lead: "14 DAYS"
    },
    {
      id: "black-laser-cut-plate-carrier",
      name: "MHA Modular Combat Plate Carrier",
      desc: "Sleek black combat plate carrier featuring advanced laser-cut MOLLE slots and quick-release tactical buckles.",
      cat: "GEAR",
      img: "/pp-27.png",
      material: "1000D BALLISTIC NYLON", moq: "50", lead: "14 DAYS"
    },
    {
      id: "assault-backpacks",
      name: "MHA Defender-X Tactical Vest",
      desc: "Modular, high-durability tactical vest designed to distribute heavy combat loads and accommodate ballistic plates.",
      cat: "GEAR",
      img: "/pp-10.jpeg",
      material: "1000D CORDURA", moq: "50", lead: "15 DAYS"
    },
    {
      id: "swat-utility-combat-vest",
      name: "MHA Tactical Duty Vest",
      desc: "High-strength mesh combat vest equipped with multiple utility pockets, ammunition slots, and adjustable shoulder straps.",
      cat: "GEAR",
      img: "/pp-32-removebg-preview.png",
      baseScale: 1.5,
      material: "REINFORCED BALLISTIC MESH", moq: "50", lead: "15 DAYS"
    },
    {
      id: "tactical-military-gear",
      name: "MHA Quick Response Medical Pouch",
      desc: "Compact, ruggedized tactical medical pouch engineered for rapid one-hand access to trauma supplies. MOLLE-compatible attachment, tear-away design, and color-coded internal organizers for mission-critical speed.",
      cat: "GEAR",
      img: "/n14.png",
      baseScale: 1.6,
      material: "1000D CORDURA", moq: "VARIES", lead: "14-21 DAYS"
    },
    {
      id: "tactical-military-gear",
      name: "MHA TacMedic Elite Pouch",
      desc: "Premium, high-capacity combat medical pouch designed for professional responders. Includes quick-pull tab, modular interior layout, and heavy-duty water-resistant construction for critical environments.",
      cat: "GEAR",
      img: "/n12.png",
      baseScale: 1.6,
      material: "1000D CORDURA", moq: "VARIES", lead: "14-21 DAYS"
    },
    {
      id: "tactical-military-gear",
      name: "MHA Medic Pro Pouch",
      desc: "Professional-grade modular medical utility pouch for tactical first responders. Secure zip closure, reinforced MOLLE webbing, and segmented interior pockets optimized for field-ready gear organization.",
      cat: "GEAR",
      img: "/n13-removebg-preview.png",
      baseScale: 1.2,
      material: "1000D CORDURA", moq: "VARIES", lead: "14-21 DAYS"
    },
    {
      id: "military-medical-gear",
      name: "MHA MEDIC-X™ First Aid Backpack",
      desc: "Battlefield-tested trauma response backpack with modular quick-access compartments for first aid kits and evacuation gear.",
      cat: "MEDICAL",
      img: "/pp-2-removebg-preview.png",
      material: "TCCC COMPLIANT", moq: "VARIES", lead: "14-25 DAYS"
    },
    {
      id: "ems-rescue-gear",
      name: "MHA MEDIC-X™ Trauma Backpack",
      desc: "High-visibility emergency medical response backpack designed for paramedics and critical rescue operations.",
      cat: "EMS",
      img: "/pp-3-removebg-preview.png",
      material: "HIGH-VIS / WATERPROOF", moq: "VARIES", lead: "10-21 DAYS"
    },
    {
      id: "law-enforcement-police-gear",
      name: "MHA RAPID-AID™ IFAK Pouch",
      desc: "Compact, rapid-access Individual First Aid Kit (IFAK) pouch designed for quick deployment of lifesaving trauma supplies.",
      cat: "POLICE",
      img: "/pp-4-removebg-preview.png",
      material: "REINFORCED BALLISTIC", moq: "VARIES", lead: "14-21 DAYS"
    },
    {
      id: "tactical-headwear-cover",
      name: "Tactical Medical Bag",
      desc: "Specialized tactical medical bag with modular internal organization for field-ready first responders.",
      cat: "ACCESSORIES",
      img: "/pp-15-removebg-preview.png",
      material: "NOMEX / MERINO MESH", moq: "200", lead: "10 DAYS"
    },
    {
      id: "modular-ems-backpack",
      name: "MHA Critical Care Trauma Kit Bag",
      desc: "A comprehensive tactical medical backpack featuring rapid-access modular color-coded organizer pouches for emergency triage.",
      cat: "EMS",
      img: "/pp-16.png",
      material: "1000D CORDURA", moq: "100", lead: "14 DAYS"
    },
    {
      id: "rapid-deploy-medical-pouch",
      name: "MHA RAPID-AID™ Responder Kit",
      desc: "Compact, quick-tear tactical medical pouch in safety red, complete with trauma shear slot and reflective warning strips.",
      cat: "MEDICAL",
      img: "/pp-18.png",
      baseScale: 1.6,
      material: "500D CORDURA / NYLON", moq: "150", lead: "10 DAYS"
    },
    {
      id: "tactical-tourniquet-pouch",
      name: "MHA Responder TQ Pouch",
      desc: "High-visibility MultiCam tourniquet holder with embroidered red TQ markings for rapid life-saving medical access.",
      cat: "MEDICAL",
      img: "/pp-22.png",
      material: "500D MULTICAM NYLON", moq: "200", lead: "10 DAYS"
    },
    {
      id: "defense-riot-gear",
      name: "MHA Medic Pro Pouch",
      desc: "Professional-grade, rapid-deploy medical utility pouch optimized for tactical first responders.",
      cat: "POLICE",
      img: "/pp-11-removebg-preview.png",
      baseScale: 1.6,
      yOffset: -40,
      material: "HIGH PROTECTION", moq: "30", lead: "20 DAYS"
    },
    {
      id: "multicam-assault-backpack",
      name: "MHA MEDIC-X™ Gen 2 Trauma bag",
      desc: "Expandable MultiCam modular backpack featuring detachable side organizers and lower utility compartments for combat medics.",
      cat: "GEAR",
      img: "/pp-25.png",
      material: "1000D CORDURA", moq: "50", lead: "15 DAYS"
    },
    {
      id: "tactical-rescue-stretcher",
      name: "Tactical Rescue Stretcher",
      desc: "High-strength, lightweight tactical rescue stretcher designed for rapid casualty evacuation in active combat zones and emergency rescue scenarios.",
      cat: "EMS",
      img: "/stretcher-removebg-preview.png",
      material: "REINFORCED TPU / HEAVY-DUTY WEBBING", moq: "50", lead: "10 DAYS"
    },
    {
      id: "load-bearing-loadouts",
      name: "MHA Combat Rescue Stretcher",
      desc: "Heavy-duty, lightweight tactical rescue stretcher designed for rapid casualty evacuation in active combat zones.",
      cat: "GEAR",
      img: "/pp-9-removebg-preview.png",
      material: "500D CORDURA", moq: "50", lead: "14 DAYS"
    },
    {
      id: "heavy-duty-range-bag",
      name: "MHA Police Range Bag",
      desc: "Spacious black tactical range bag with dual handles, side compartments, and ID panel for ammunition and gear transport.",
      cat: "GEAR",
      img: "/pp-24.png",
      material: "1000D BALLISTIC NYLON", moq: "100", lead: "14 DAYS"
    },
    {
      id: "multicam-tactical-rifle-case",
      name: "MHA Tactical Rifle Transport Case",
      desc: "Heavy-duty MultiCam padded rifle transport bag equipped with laser-cut MOLLE webbing and reinforced carry straps.",
      cat: "GEAR",
      img: "/pp-29.png",
      material: "1000D CORDURA", moq: "50", lead: "15 DAYS"
    },
    {
      id: "tactical-patrol-gear-bag",
      name: "MHA TITAN Police Duty Bag",
      desc: "Heavy-duty black tactical gear bag featuring a front laser-cut MOLLE panel, large loop area for ID patches, and dual zippered side pockets.",
      cat: "GEAR",
      img: "/pp-31.png",
      material: "1000D BALLISTIC NYLON", moq: "100", lead: "14 DAYS"
    },
    {
      id: "organized-gear-duffel-bag",
      name: "MHA Police duty bag",
      desc: "Spacious tactical duffel bag showing interior tool loops, mesh organizing pockets, and dual pistol sleeves.",
      cat: "GEAR",
      img: "/pp-34.png",
      material: "1000D BALLISTIC NYLON", moq: "100", lead: "14 DAYS"
    },
    {
      id: "deployment-gear-duffel-bag",
      name: "MHA Deployment Gear Duffel Bag",
      desc: "Heavy-duty tactical deployment gear duffel bag in camouflage pattern featuring reinforced carry straps, multiple compartments, and advanced MOLLE webbing for custom attachments.",
      cat: "GEAR",
      img: "/duffel-bag.png",
      material: "1000D CORDURA NYLON", moq: "50", lead: "15 DAYS"
    },
    {
      id: "ems-responder-kits",
      name: "MHA SHIELD™ Concealable Armor Vest",
      desc: "Lightweight, high-protection concealable body armor vest designed for discreet ballistic protection.",
      cat: "EMS",
      img: "/pp-7-removebg-preview.png",
      baseScale: 1.5,
      material: "LIFE SUPPORT", moq: "100", lead: "12 DAYS"
    },
    {
      id: "tactical-duty-belt",
      name: "MHA Gen 2 Police Utility & Gear Belt",
      desc: "Reinforced duty belt equipped with modular quick-access gear pouches for law enforcement and tactical security operators.",
      cat: "GEAR",
      img: "/pp-20.png",
      material: "REINFORCED BALLISTIC", moq: "100", lead: "12 DAYS"
    },
    {
      id: "coyote-modular-chest-rig",
      name: "MHA Vanguard Tactical Chest Rig",
      desc: "Lightweight modular chest rig system in coyote brown with an integrated front utility pouch and lower roll attachment.",
      cat: "GEAR",
      img: "/pp-30.png",
      material: "500D CORDURA", moq: "100", lead: "12 DAYS"
    },
    {
      id: "police-duty-belt-system",
      name: "MHA POLICE DUTY POUCHE BELT",
      desc: "Complete law enforcement duty belt system including holster, handcuff pouch, radio holder, and utility pouches.",
      cat: "POLICE",
      img: "/pp-33.png",
      material: "REINFORCED NYLON WEBBING", moq: "100", lead: "12 DAYS"
    },
    {
      id: "gray-operator-patrol-vest",
      name: "MHA Security Operations Vest",
      desc: "Sleek slate-gray utility vest with front loop panels, dual breast cargo pockets, and lower webbing slots.",
      cat: "POLICE",
      img: "/pp-35-removebg-preview.png",
      material: "NYCO CANVAS / MESH LINING", moq: "50", lead: "14 DAYS"
    },
    {
      id: "riot-control-suit",
      name: "MHA Full Body Riot Control Suit",
      desc: "Comprehensive tactical body protection system designed for law enforcement, featuring impact-resistant hard plates, trauma-dampening padding, and integrated joint guards.",
      cat: "POLICE",
      img: "/riot-suit-removebg-preview.png",
      material: "HIGH-IMPACT POLYCARBONATE / EVA", moq: "10", lead: "15 DAYS"
    },
    {
      id: "tactical-uniforms-apparel",
      name: "Gen 2 Leaser molle military medical backpack",
      desc: "Next-generation laser-cut MOLLE military medical backpack with modular organization for combat medics.",
      cat: "GEAR",
      img: "/pp-8-removebg-preview.png",
      material: "NYCO RIPSTOP", moq: "200", lead: "21 DAYS"
    },
    {
      id: "tactical-accessories",
      name: "MHA CORE™ Utility Pouch",
      desc: "Heavy-duty tactical utility pouch designed for organizing essential accessories, tools, and field gear.",
      cat: "ACCESSORIES",
      img: "/pp-5-removebg-preview.png",
      baseScale: 1.6,
      material: "TACTICAL GRADE", moq: "VARIES", lead: "7-14 DAYS"
    },
    {
      id: "tactical-shemagh-scarf",
      name: "MHA SHEMAGH",
      desc: "Traditional desert operator shemagh in black and tan pattern, providing climate and sand protection.",
      cat: "ACCESSORIES",
      img: "/pp-23.png",
      material: "100% PREMIUM COTTON", moq: "200", lead: "10 DAYS"
    },
    {
      id: "camo-scrim-net",
      name: "MHA CAMOUFLAGE NET SCRIM",
      desc: "Woodland camouflage scrim net scarf designed for tactical concealment and climate protection.",
      cat: "ACCESSORIES",
      img: "/pp-26.png",
      material: "POLY-COTTON MESH", moq: "200", lead: "10 DAYS"
    },
    {
      id: "sniper-veil-draped",
      name: "MHA CAMOUFLAGE NET SCRIM",
      desc: "Woodland camo sniper concealment veil, drapable over helmets or gear for maximum battlefield stealth.",
      cat: "ACCESSORIES",
      img: "/pp-28.png",
      material: "BREATHABLE COTTON MESH", moq: "200", lead: "10 DAYS"
    },

    {
      id: "deployment-gear-duffel-bag",
      name: "MHA Deployment Gear Duffel Bag",
      desc: "Heavy-duty tactical deployment gear duffel bag in camouflage pattern featuring reinforced carry straps, multiple compartments, and advanced MOLLE webbing for custom attachments.",
      cat: "GEAR",
      img: "/duffel-bag.png",
      material: "1000D CORDURA NYLON", moq: "50", lead: "15 DAYS"
    }
  ];

  const filteredMainCategories = mainCategories;

  return (
    <>
      <section id="products" className="bg-forge-black relative z-20 py-10 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          {/* Header */}
          <div className="mb-16 border-b border-white/5 pb-8">
            <SlideIn from="left">
              <div className="flex items-center gap-4">
                <div className="h-8 w-[2px] bg-amber-fire hidden sm:block" />
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-white-pure tracking-tight whitespace-nowrap uppercase">
                  FEATURED <span className="text-amber-fire animate-glow">PRODUCTS.</span>
                </h2>
              </div>
            </SlideIn>
          </div>

          <RevolvingStrip
            items={filteredMainCategories}
            activeIndex={activeMainIndex}
            setActiveIndex={setActiveMainIndex}
            titlePrefix="REQUEST CATALOGUE →"
          />
        </div>

      </section>
    </>
  );
};

const MaterialsTech = () => {
  const [index, setIndex] = useState(0);
  const materialLogos = [
    { id: 1, img: '/e-1.png', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 2, img: '/e-2.png', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 3, img: '/e-3.png', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 4, img: '/e-4.png', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 5, img: '/e-5.png', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 6, img: '/e-6.png', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 7, img: '/e-7.png', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 8, img: '/e-8.png', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 9, img: '/e-9.png', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 10, img: '/e-10.png', label: 'EXHIBITIONS & TRADE SHOWS' },
  ].map((m, i) => ({ ...m, animationType: i % 4 }));

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % materialLogos.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [materialLogos.length]);

  const getAnimation = (type: number) => {
    switch (type) {
      case 0: return { initial: { opacity: 0, scale: 0.5 }, animate: { opacity: 1, scale: 1.1 }, exit: { opacity: 0, scale: 1.3 } };
      case 1: return { initial: { opacity: 0, y: -60 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 60 } };
      case 2: return { initial: { opacity: 0, x: 100 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -100 } };
      case 3: return { initial: { opacity: 0, scale: 1.05, filter: "brightness(1.5)" }, animate: { opacity: 1, scale: 1, filter: "brightness(1)" }, exit: { opacity: 0, scale: 0.95 } };
      default: return { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
    }
  };

  return (
    <section className="bg-forge-black pt-20 pb-10 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <SlideIn from="bottom">
            <h2 className="text-4xl md:text-7xl uppercase tracking-tighter">MATERIALS & <span className="text-amber-fire animate-glow">TECHNOLOGIES.</span></h2>
          </SlideIn>
        </div>

        <div className="relative h-[200px] md:h-[250px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {(() => {
              const currentLogo = materialLogos[index] || materialLogos[0] || { img: '', label: '', animationType: 0 };
              return (
                <motion.div
                  key={index}
                  {...getAnimation(currentLogo.animationType)}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute flex flex-col items-center"
                >
                  <img
                    src={currentLogo.img}
                    alt={currentLogo.label}
                    loading="lazy"
                    decoding="async"
                    className="h-20 md:h-28 w-auto object-contain filter drop-shadow-[0_0_20px_rgba(255,115,0,0.2)]"
                  />
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-4 mt-12">
          {materialLogos.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-[2px] transition-all duration-500 ${index === i ? 'w-12 bg-amber-fire' : 'w-4 bg-white/10'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Exhibitions = () => {
  const [index, setIndex] = useState(0);
  const exhibitionLogos = [
    {
      id: 1,
      img: '/21.png',
      label: '',
      animationType: 0
    },
    {
      id: 2,
      img: '/22.png',
      label: '',
      animationType: 1
    },
    {
      id: 3,
      img: '/23.png',
      label: '',
      animationType: 2
    },
    {
      id: 4,
      img: '/24.png',
      label: '',
      animationType: 3
    },
    {
      id: 5,
      img: '/25.png',
      label: '',
      animationType: 0
    }
  ];

  useEffect(() => {
    if (exhibitionLogos.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % exhibitionLogos.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [exhibitionLogos.length]);

  const getAnimation = (type: number) => {
    switch (type) {
      case 0: return { initial: { opacity: 0, scale: 0.5 }, animate: { opacity: 1, scale: 1.1 }, exit: { opacity: 0, scale: 1.3 } };
      case 1: return { initial: { opacity: 0, y: -60 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 60 } };
      case 2: return { initial: { opacity: 0, x: 100 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -100 } };
      case 3: return { initial: { opacity: 0, scale: 1.05, filter: "brightness(1.5)" }, animate: { opacity: 1, scale: 1, filter: "brightness(1)" }, exit: { opacity: 0, scale: 0.95 } };
      default: return { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
    }
  };

  return (
    <section className="bg-forge-black pt-10 pb-20 relative overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <SlideIn from="bottom">
            <h2 className="text-4xl md:text-7xl uppercase tracking-tighter">Upcoming exhibitions & <span className="text-amber-fire animate-glow">TRADE SHOWS.</span></h2>
          </SlideIn>
        </div>

        <div className="relative h-[200px] md:h-[250px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {(() => {
              const current = exhibitionLogos[index] || exhibitionLogos[0];
              return (
                <motion.div
                  key={index}
                  {...getAnimation(current.animationType)}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute flex items-center justify-center w-[240px] h-[120px] md:w-[320px] md:h-[160px]"
                >
                  <img
                    src={current.img}
                    alt="Exhibition Logo"
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full object-contain"
                  />
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>

        {/* Technical Indicators */}
        {exhibitionLogos.length > 1 && (
          <div className="flex justify-center gap-4 mt-12">
            {exhibitionLogos.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-1 transition-all duration-700 ${i === index ? 'w-12 bg-amber-fire' : 'w-4 bg-white/20'}`}
              />
            ))}
          </div>
        )}
      </div>

    </section>
  );
};

const ExhibitionShowcase = () => {
  const [index, setIndex] = useState(0);
  const images = ["/ex-1.webp", "/ex-2.webp", "/ex-3.webp"];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Preload exhibition images in background memory cache
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <section className="bg-forge-black py-20 relative overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="aspect-[4/5] md:aspect-[16/10] relative overflow-hidden group border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={images[index]}
                className="w-full h-full object-cover"
                alt="MHA Exhibition"
              />
            </motion.div>
          </AnimatePresence>

          {/* Tactical Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-forge-black/60 via-transparent to-forge-black/40 pointer-events-none" />

          {/* Top Center Showcase Title */}
          <div className="absolute top-0 left-0 right-0 flex justify-center z-20 pointer-events-none pt-6 md:pt-10 px-6">
            <div className="relative">
              {/* Glassmorphism background */}
              <div className="absolute inset-0 bg-forge-black/75 backdrop-blur-md border border-amber-fire/30 rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.8),0_0_30px_rgba(255,115,0,0.15)]" />

              <div className="relative z-10 px-5 py-3 md:px-8 md:py-4 flex flex-col items-center gap-1.5">
                {/* Main Highlighted Headline */}
                <h3 className="font-display text-xl md:text-3xl text-white-pure tracking-widest uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] font-bold">
                  EMS WORLD <span className="text-amber-fire animate-glow">EXPO USA 2025</span>
                </h3>

                {/* Accent separator line */}
                <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-amber-fire to-transparent mt-1 opacity-80" />
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 right-6 flex gap-3">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-1 transition-all duration-700 ${i === index ? 'w-12 bg-amber-fire' : 'w-4 bg-white/20'}`}
              />
            ))}
          </div>

          {/* Corner Accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-l border-t border-white/20" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-white/20" />
        </div>
      </div>
    </section>
  );
};

const StrategicCapabilities = () => {
  const capabilities = [
    {
      title: "Advanced Material Engineering",
      subtitle: "High-performance technical fabrics for extreme operational environments.",
      icon: <Shield size={32} />,
      highlights: [
        "Ballistic-grade nylon & ripstop fabrics",
        "Waterproof & weather-resistant coatings",
        "Flame-retardant material solutions",
        "High abrasion resistance textiles"
      ],
      color: "border-amber-fire/10 hover:border-amber-fire/40 shadow-amber-fire/5"
    },
    {
      title: "Precision Manufacturing Systems",
      subtitle: "Modern in-house production ensuring strict quality and dimensional accuracy.",
      icon: <Factory size={32} />,
      highlights: [
        "laser cutting technology",
        "Reinforced tactical stitching systems",
        "Automated pattern development",
        "MOLLE integration accuracy"
      ],
      color: "border-amber-fire/10 hover:border-amber-fire/40 shadow-amber-fire/5"
    },
    {
      title: "Tactical Design Innovation",
      subtitle: "Designing with real operational feedback for field-ready reliability.",
      icon: <Target size={32} />,
      highlights: [
        "Ergonomic load distribution",
        "Modular tactical systems",
        "Rapid-access medical designs",
        "Field-tested prototypes"
      ],
      color: "border-amber-fire/10 hover:border-amber-fire/40 shadow-amber-fire/5"
    },
    {
      title: "Quality Control & Field Testing",
      subtitle: "Every product tested under strict conditions for critical mission reliability.",
      icon: <Search size={32} />,
      highlights: [
        "Load & stress testing",
        "Environmental simulation",
        "Water & abrasion testing",
        "Multi-stage inspection system"
      ],
      color: "border-amber-fire/10 hover:border-amber-fire/40 shadow-amber-fire/5"
    },
    {
      title: "Private Label Solutions",
      subtitle: "Complete customization solutions for global brands and distributors.",
      icon: <Tag size={32} />,
      highlights: [
        "Custom logo & branding",
        "Fabric & color customization",
        "Product modification options",
        "Bulk production scalability"
      ],
      color: "border-amber-fire/10 hover:border-amber-fire/40 shadow-amber-fire/5"
    },
    {
      title: "Research & Development (R&D)",
      subtitle: "Continuous innovation ensuring we stay ahead in tactical development.",
      icon: <FlaskConical size={32} />,
      highlights: [
        "Field research collaboration",
        "Prototype development",
        "Product lifecycle improvement",
        "Lightweight material innovation"
      ],
      color: "border-amber-fire/10 hover:border-amber-fire/40 shadow-amber-fire/5"
    }
  ];

  return (
    <section className="bg-forge-black py-32 relative overflow-hidden border-b border-white/5">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <SlideIn from="bottom">
            <h2 className="text-4xl md:text-7xl mb-8 uppercase font-display tracking-tight">SPECIALIZED <span className="text-amber-fire">PRODUCTIONS.</span></h2>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light uppercase tracking-[0.2em] max-w-3xl mx-auto opacity-70">
              Built with precision. Tested in the field. Trusted globally.
            </p>
          </SlideIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((cap, i) => (
            <SlideIn key={i} from="bottom" delay={i * 0.1}>
              <div className={`group relative p-10 border bg-steel-dark/40 backdrop-blur-sm transition-all duration-700 h-full flex flex-col hover:shadow-2xl ${cap.color}`}>
                <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity font-display text-8xl pointer-events-none select-none">
                  {`0${i + 1}`}
                </div>

                <div className="text-amber-fire mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500">
                  <div className="p-4 border border-amber-fire/10 inline-block">
                    {cap.icon}
                  </div>
                </div>

                <h3 className="text-2xl mb-4 text-white-pure font-medium tracking-wider group-hover:text-amber-fire transition-colors relative z-10">
                  {cap.title}
                </h3>

                <p className="font-sans text-xs text-white mb-8 font-normal leading-relaxed uppercase tracking-wider relative z-10">
                  {cap.subtitle}
                </p>

                <div className="mt-auto space-y-4 relative z-10">
                  <div className="h-[1px] w-12 bg-amber-fire/40 mb-6" />
                  <div className="grid grid-cols-1 gap-y-3">
                    {cap.highlights.map((point, j) => (
                      <div key={j} className="flex items-start gap-3 group/item">
                        <div className="w-1.5 h-1.5 bg-amber-fire/30 mt-1.5 group-hover/item:bg-amber-fire transition-colors" />
                        <span className="font-mono text-[9px] text-white/70 uppercase tracking-widest leading-relaxed group-hover/item:text-white transition-colors">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const CoreTechnologies = () => {
  const techs = [
    {
      title: "Precision Laser Cutting",
      desc: "Ensures clean, cauterized edges and micron-accurate patterns.",
      icon: <Target size={32} />
    },
    {
      title: "3D Prototyping",
      desc: "Advanced modeling for ergonomic fit and field functionality.",
      icon: <Box size={32} />
    },
    {
      title: "Automated Bartacking",
      desc: "Reinforced stitching at all critical high-stress points.",
      icon: <Activity size={32} />
    },
    {
      title: "MOLLE Integration",
      desc: "Expert modular systems for maximum field versatility.",
      icon: <Grid size={32} />
    }
  ];

  return (
    <section className="relative overflow-hidden bg-forge-black py-16 md:py-24">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 z-0 bg-[url('/hero-1.webp')] bg-cover bg-center grayscale opacity-5 mix-blend-luminosity" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24">
          <SlideIn from="right">
            <h2 className="text-5xl md:text-7xl">CORE <span className="text-amber-fire animate-glow">TECHNOLOGIES.</span></h2>
          </SlideIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {techs.map((tech, i) => (
            <SlideIn key={i} from={i % 2 === 0 ? "left" : "right"} delay={i * 0.1}>
              <div className="group bg-steel-dark/30 border border-steel-gray/10 p-10 h-full relative overflow-hidden transition-all duration-500 hover:border-amber-fire/30 industrial-border">
                {/* Icon with glow */}
                <div className="text-amber-fire mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500 transform-gpu">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,115,0,0.15)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {tech.icon}
                </div>

                <h3 className="text-2xl mb-4 relative z-10 group-hover:text-amber-fire transition-colors">{tech.title}</h3>
                <p className="font-sans text-steel-gray text-sm font-light leading-relaxed relative z-10">
                  {tech.desc}
                </p>

                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/5 transition-all duration-500 group-hover:border-amber-fire/40" />
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-amber-fire transition-all duration-500 group-hover:w-full" />
              </div>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  return (
    <section id="contact" className="bg-forge-black relative overflow-hidden diagonal-cut-top">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/contact.webp"
          className="w-full h-full object-cover brightness-[0.5] contrast-110"
          alt="Contact Background"
        />
        {/* Subtle Brand Tint */}
        <div className="absolute inset-0 bg-amber-fire/10 mix-blend-overlay" />
        {/* Dark Gradient for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/60 to-forge-black opacity-80" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-24">
        <SlideIn from="left">
          <div className="pt-4 md:pt-0">
            <h2 className="text-5xl md:text-7xl mb-8 leading-tight">CONNECT <br /><span className="text-amber-fire">DIRECTLY.</span></h2>
            <p className="font-mono text-white-pure font-bold text-sm md:text-lg tracking-widest uppercase mb-16 leading-relaxed">
              ESTABLISH A SECURE LINE FOR MANUFACTURING INQUIRIES AND BLUEPRINT SUBMISSIONS.
            </p>

            <div className="space-y-12">
              <div className="flex gap-6 relative">
                <div className="w-12 h-12 flex items-center justify-center border border-amber-fire/30 rounded-full text-amber-fire flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div className="flex-1">
                  <span className="spec-label block mb-1">PHONE LINE</span>
                  <a href="https://wa.me/923206358849" target="_blank" rel="noopener noreferrer" className="font-mono text-white-pure hover:text-amber-fire transition-colors block w-fit">+92 320 635 8849</a>
                  <div className="absolute top-1/2 left-0 w-full h-[1px] border-t border-dashed border-white/10 -z-1" />
                </div>
              </div>
              <div className="flex gap-6 relative">
                <div className="w-12 h-12 flex items-center justify-center border border-amber-fire/30 rounded-full text-amber-fire flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div className="flex-1">
                  <span className="spec-label block mb-1">EMAIL NODES</span>
                  <div className="font-mono text-white-pure flex flex-col gap-1">
                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=Info@mhaindustry.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-fire transition-colors w-fit">Info@mhaindustry.com</a>
                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mhatactical@gmail.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-fire transition-colors w-fit">mhatactical@gmail.com</a>
                  </div>
                  <div className="absolute top-1/2 left-0 w-full h-[1px] border-t border-dashed border-white/10 -z-1" />
                </div>
              </div>
              <div className="flex gap-6 relative">
                <div className="w-12 h-12 flex items-center justify-center border border-amber-fire/30 rounded-full text-amber-fire">
                  <MapPin size={20} />
                </div>
                <div className="flex-1">
                  <span className="spec-label block mb-1">OPERATIONS HQ</span>
                  <p className="font-mono text-white-pure">Paris Road, Sialkot 51310, Pakistan</p>
                  <div className="absolute top-1/2 left-0 w-full h-[1px] border-t border-dashed border-white/10 -z-1" />
                </div>
              </div>
              {!isPakistan && (
                <div className="flex gap-6 relative">
                  <div className="w-12 h-12 flex items-center justify-center border border-amber-fire/30 rounded-full text-amber-fire">
                    <MapPin size={20} />
                  </div>
                  <div className="flex-1">
                    <span className="spec-label block mb-1">LIAISON OFFICE USA</span>
                    <p className="font-mono text-white-pure">10188 Fabled Waters Court, Spring Valley, CA 91977</p>
                    <div className="absolute top-1/2 left-0 w-full h-[1px] border-t border-dashed border-white/10 -z-1" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </SlideIn>

        <SlideIn from="right">
          <div className="bg-forge-black/80 backdrop-blur-md border border-white/10 p-12 relative overflow-hidden h-full">
            <div className="absolute top-0 right-0 p-4 font-mono text-[8px] text-white/10"></div>
            <form className="space-y-10">
              <input type="text" className="blueprint-input" placeholder="CLIENT NAME" />
              <input type="email" className="blueprint-input" placeholder="CONTACT EMAIL" />
              <input type="text" className="blueprint-input" placeholder="SUBJECT / PROJECT CODE" />
              <textarea className="blueprint-input min-h-[150px]" placeholder="DETAILED SCHEMATIC DESCRIPTION..." />
              <button type="button" className="btn-industrial w-full group">
                <span>SEND ENQUIRY →</span>
              </button>
            </form>
          </div>
        </SlideIn>
      </div>
    </section>
  );
};

const Footer = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  return (
    <footer className="bg-forge-black pt-20 md:pt-32 pb-12 relative overflow-hidden border-t border-steel-gray/10">
      {/* Massive Watermark */}
      <div className="absolute bottom-0 left-0 w-full text-[15vw] font-display text-white-pure opacity-[0.03] leading-none pointer-events-none select-none">
        MHA INDUSTRY
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-32">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center mb-8 group">
              <img
                src="/logo.png"
                alt="MHA Industry"
                className="h-20 w-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity"
                style={{ imageRendering: 'auto' }}
              />
            </Link>
            <p className="font-sans text-steel-gray font-light text-lg md:text-xl tracking-wide max-w-md leading-loose mb-12">
              Customer satisfaction is our priority. We deliver quality with Economy.
            </p>
            <div className="flex gap-6">
              <a href="#" className="w-10 h-10 border border-steel-gray/20 flex items-center justify-center text-steel-gray hover:border-amber-fire hover:text-amber-fire transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-steel-gray/20 flex items-center justify-center text-steel-gray hover:border-amber-fire hover:text-amber-fire transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-steel-gray/20 flex items-center justify-center text-steel-gray hover:border-amber-fire hover:text-amber-fire transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-steel-gray/20 flex items-center justify-center text-steel-gray hover:border-amber-fire hover:text-amber-fire transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <span className="font-mono text-base text-amber-fire font-light tracking-widest block mb-8 uppercase">NAVIGATE</span>
            <ul className="space-y-4 font-mono text-sm text-white-pure font-light tracking-widest">
              <li><Link to="/" className="hover:text-amber-fire transition-colors uppercase">HOME</Link></li>
              {isPakistan ? (
                <li>
                  <a href="#contact" onClick={(e) => handleGlobalNavClick(e, '#contact')} className="hover:text-amber-fire transition-colors uppercase">CONTACT</a>
                </li>
              ) : (
                <>
                  <li><Link to="/capabilities" className="hover:text-amber-fire transition-colors uppercase">CAPABILITIES</Link></li>
                  <li><Link to="/blog" className="hover:text-amber-fire transition-colors uppercase">BLOGS</Link></li>
                  <li><Link to="/process" className="hover:text-amber-fire transition-colors uppercase">SERVICES</Link></li>
                  <li><Link to="/contact" className="hover:text-amber-fire transition-colors uppercase">CONTACT</Link></li>
                  <li><Link to="/about" className="hover:text-amber-fire transition-colors uppercase">ABOUT US</Link></li>
                </>
              )}
            </ul>
          </div>

          <div>
            <span className="font-mono text-base text-amber-fire font-light tracking-widest block mb-8 uppercase">SYSTEM</span>
            <ul className="space-y-4 font-mono text-sm text-white-pure font-light tracking-widest">
              <li><a href="#" className="hover:text-amber-fire transition-colors uppercase">PRIVACY POLICY</a></li>
              <li><a href="#" className="hover:text-amber-fire transition-colors uppercase">TERMS OF SERVICE</a></li>
              <li><a href="#" className="hover:text-amber-fire transition-colors uppercase">ISO CERTIFICATION</a></li>
              <li><a href="#" className="hover:text-amber-fire transition-colors uppercase">QC PROTOCOLS</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-steel-gray/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-mono text-[10px] text-steel-gray/50 uppercase tracking-widest">
            © MHA INDUSTRY {new Date().getFullYear()} — ALL RIGHTS RESERVED
          </p>
          <div className="flex gap-12 font-mono text-[10px] text-steel-gray/30 uppercase tracking-tighter">
            <a
              href="https://wa.me/923105402197"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-fire transition-colors"
            >

            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ContactPage = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Contact MHA Industry | Tactical Gear Manufacturer Sialkot Pakistan',
    description: 'Get in touch with MHA Industry — a leading tactical gear and military equipment manufacturer based in Sialkot, Pakistan. Contact us for OEM quotes, private label projects, and bulk production inquiries.',
    keywords: 'contact tactical gear manufacturer, MHA Industry contact, Sialkot tactical manufacturer, OEM inquiry Pakistan, military equipment supplier contact, tactical gear quote, bulk order tactical gear, mhatactical@gmail.com',
    canonical: 'https://mhaindustry.com/contact',
    ogImage: '/hero-3.webp',
  });

  const channels = [
    {
      icon: <Phone size={24} />,
      title: "DIRECT LINE",
      val: <a href="https://wa.me/923206358849" target="_blank" rel="noopener noreferrer" className="hover:text-amber-fire transition-colors font-mono block">+92 320 635 8849</a>,
      id: "SIGNAL_01"
    },
    {
      icon: <Mail size={24} />,
      title: "SECURE EMAIL",
      val: (
        <span className="flex flex-col gap-1 font-mono">
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=Info@mhaindustry.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-fire transition-colors block">Info@mhaindustry.com</a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mhatactical@gmail.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-fire transition-colors block">mhatactical@gmail.com</a>
        </span>
      ),
      id: "SIGNAL_02"
    },
    // { icon: <MapPin size={24} />, title: "OPERATIONS HQ", val: "PARIS ROAD,SIALKOT 51310", id: "SIGNAL_03" }//
    {
      icon: <MapPin size={24} />,
      title: "OUR LOCATIONS",
      val: (
        <span className="whitespace-pre-line block">
          {isPakistan ? `Operations HQ:
Paris Road, Sialkot 51310, Pakistan` : `Operations HQ:
Paris Road, Sialkot 51310, Pakistan

Liaison Office USA:
10188 Fabled Waters Court,
Spring Valley, CA 91977, USA`}
        </span>
      ),
      id: "SIGNAL_03",
    }
  ];

  return (
    <div className="bg-forge-black min-h-screen pt-20 relative overflow-hidden">
      {/* Background Graphic Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,115,0,0.05)_0%,transparent_70%)] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(255,115,0,0.05)_0%,transparent_70%)] translate-y-1/2 -translate-x-1/2" />
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 relative z-10 border-b border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SlideIn from="left">
              <span className="font-mono text-[10px] tracking-[0.5em] text-amber-fire uppercase mb-6 block">SYSTEM_ACCESS: GRANTED</span>
              <h1 className="text-6xl md:text-8xl font-display leading-[0.9] mb-10 uppercase tracking-tighter">
                CONTACT <br /><span className="text-amber-fire drop-shadow-[0_0_30px_rgba(255,106,0,0.3)]">COMMAND.</span>
              </h1>
            </SlideIn>

            <SlideIn from="left" delay={0.2}>
              <p className="text-steel-gray text-lg md:text-xl font-light leading-relaxed max-w-xl uppercase tracking-wide mb-12">
                ESTABLISH A SECURE CONNECTION WITH OUR MANUFACTURING FACILITY. OUR TEAM IS STANDING BY FOR YOUR SPECIFICATIONS.
              </p>
            </SlideIn>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {channels.map((ch, i) => (
                <SlideIn key={i} from="bottom" delay={0.3 + i * 0.1}>
                  <div className="group p-6 bg-steel-dark/20 border border-white/5 hover:border-amber-fire/40 transition-all duration-500 rounded-sm">
                    <div className="text-amber-fire mb-4 group-hover:scale-110 transition-transform">{ch.icon}</div>
                    <span className="font-mono text-[9px] text-white/20 block mb-1">{ch.id}</span>
                    <h4 className="text-xs font-bold text-white-pure mb-2 uppercase">{ch.title}</h4>
                    <div className="text-[10px] text-steel-gray font-mono break-words">{ch.val}</div>
                  </div>
                </SlideIn>
              ))}
            </div>
          </div>

          <SlideIn from="right" delay={0.4}>
            <div className="relative aspect-square rounded-full border border-amber-fire/10 p-12 flex items-center justify-center">
              <div className="absolute inset-0 border border-dashed border-white/5 rounded-full animate-[spin_100s_linear_infinite]" />
              <div className="absolute inset-10 border border-amber-fire/5 rounded-full animate-[spin_60s_linear_infinite_reverse]" />

              <div className="relative z-10 text-center flex flex-col items-center">
                <div className="w-24 h-24 bg-amber-fire rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(255,106,0,0.3)] mb-8">
                  <Shield size={40} className="text-forge-black" />
                </div>
                <div className="font-mono text-[10px] text-amber-fire tracking-[0.5em] mb-2">SIALKOT_HUB</div>
                <div className="text-2xl font-display text-white-pure">32.4945° N, 74.5229° E</div>
              </div>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Main Form Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3">
            <SlideIn from="left">
              <div className="sticky top-32">
                <h3 className="text-4xl font-display text-white-pure mb-8">TRANSMIT <br /><span className="text-amber-fire">BRIEFING</span></h3>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-1 h-8 bg-amber-fire" />
                    <p className="text-steel-gray text-sm font-light leading-relaxed uppercase">
                      PROVIDE YOUR FULL PROJECT REQUIREMENTS. OUR RESPONSE PROTOCOL ENSURES A FEEDBACK LOOP WITHIN 12 HOURS.
                    </p>
                  </div>
                  <div className="p-6 bg-amber-fire/5 border-l border-amber-fire">
                    <span className="font-mono text-[9px] text-amber-fire uppercase block mb-2 tracking-widest font-bold">Priority Support</span>
                    <p className="text-[11px] text-steel-gray font-light uppercase tracking-wider">
                      EXISTING CONTRACT HOLDERS SHOULD USE THE DEDICATED SUPPORT CHANNEL FOR ACCELERATED PROCESSING.
                    </p>
                  </div>
                </div>
              </div>
            </SlideIn>
          </div>

          <div className="lg:w-2/3">
            <SlideIn from="bottom">
              <div className="bg-steel-dark/10 border border-white/5 p-1 md:p-2 relative group overflow-hidden">
                <div className="absolute top-0 right-0 p-4 font-mono text-[8px] text-white/10 group-hover:text-amber-fire transition-colors">SECURE_FORM_V3.0</div>
                <div className="bg-forge-black border border-white/5 p-8 md:p-16">
                  <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <SlideIn from="bottom" delay={0.1}>
                        <div className="space-y-4">
                          <label className="spec-label block text-xs">CLIENT_IDENTIFIER</label>
                          <input type="text" className="blueprint-input py-4 text-base" placeholder="Enter Full Name" />
                        </div>
                      </SlideIn>
                      <SlideIn from="bottom" delay={0.2}>
                        <div className="space-y-4">
                          <label className="spec-label block text-xs">SIGNAL_COORDS</label>
                          <input type="email" className="blueprint-input py-4 text-base" placeholder="Email Address" />
                        </div>
                      </SlideIn>
                    </div>

                    <SlideIn from="bottom" delay={0.3}>
                      <div className="space-y-4">
                        <label className="spec-label block text-xs">PROJECT_SECTOR</label>
                        <select className="blueprint-input py-4 appearance-none bg-forge-black w-full cursor-pointer uppercase text-sm">
                          <option>Tactical Gear Manufacturing</option>
                          <option>Uniform Production</option>
                          <option>OEM Partnerships</option>
                          <option>Distribution Requests</option>
                          <option>Other Operational Needs</option>
                        </select>
                      </div>
                    </SlideIn>

                    <SlideIn from="bottom" delay={0.4}>
                      <div className="space-y-4">
                        <label className="spec-label block text-xs">TECHNICAL_DESCRIPTION</label>
                        <textarea className="blueprint-input min-h-[200px] py-6 text-base" placeholder="Describe your manufacturing needs, required materials, and volume targets..." />
                      </div>
                    </SlideIn>

                    <SlideIn from="bottom" delay={0.5}>
                      <button className="btn-industrial w-full py-6 group relative overflow-hidden text-lg">
                        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                        <span className="relative z-10 flex items-center justify-center gap-4">
                          SEND SIGNAL <ArrowRight size={24} />
                        </span>
                      </button>
                    </SlideIn>
                  </form>
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* Decorative Grid Accent */}
      <div className="max-w-7xl mx-auto px-6 pb-20 opacity-10">
        <div className="flex justify-between items-center border-t border-white/5 pt-10">
          <div className="font-mono text-[10px] tracking-[0.4em] text-white/40 uppercase">MHA_OPERATIONAL_COMMAND_COMMUNICATIONS</div>
          <div className="flex gap-1.5">
            {[...Array(12)].map((_, i) => (
              <div key={i} className={`h-1 w-4 bg-amber-fire/30 ${i < 4 ? 'bg-amber-fire' : ''}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'About MHA Industry | 30+ Years Tactical Gear Manufacturing Legacy',
    description: 'Founded in 1990, MHA Industry is a Sialkot-based tactical gear manufacturer with over 30 years of experience. Trusted by defense forces, law enforcement, and EMS professionals in 30+ countries worldwide.',
    keywords: 'about MHA Industry, tactical gear manufacturer history, Sialkot Pakistan manufacturer, Muhammad Hammad Arif, military gear company, defense equipment manufacturer, 30 years tactical manufacturing, EMS gear company, law enforcement equipment maker',
    canonical: 'https://mhaindustry.com/about',
    ogImage: '/hero-2.webp',
  });

  const team = [
    { name: "Muhammad Arif", role: "Founder & Chairman", desc: "The visionary who established our foundation in 1990, specializing in premium glove manufacturing." },
    { name: "Muhammad Hammad Arif", role: "Chief Executive Officer", desc: "Leading the transition to tactical gear since 2010, focusing on precision R&D and global expansion." },
    { name: "Asif Raza", role: "Head of R&D / Production", desc: "The technical lead behind our pattern-making and stringent material testing protocols." },
    { name: "Muhammad Usman", role: "Global Marketing Director", desc: "Driving MHA's presence across 30+ countries through strategic international relations." }
  ];

  return (
    <div className="bg-forge-black min-h-screen pt-20 pb-12 relative">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img src="/hero-2.webp" alt="Background" loading="lazy" decoding="async" className="w-full h-full object-cover max-sm:object-right opacity-[0.04] mix-blend-luminosity grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black opacity-90" />
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-10 md:py-16 relative z-10 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <SlideIn from="left">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.9] mb-12 uppercase tracking-tighter">
              TACTICAL <br /><span className="text-amber-fire drop-shadow-[0_0_40px_rgba(255,106,0,0.4)]">LEGACY.</span>
            </h1>
            <div className="space-y-8">
              <p className="font-mono text-white-pure font-bold text-sm md:text-lg tracking-widest uppercase leading-relaxed">
                From a specialized glove manufacturer in 1990 to a global defense production hub.
              </p>
              <div className="h-[1px] w-24 bg-amber-fire" />
              <p className="text-steel-gray text-lg leading-relaxed">
                Under the strategic leadership of our CEO, Muhammad Hammad Arif, we have pioneered the integration of traditional craftsmanship with cutting-edge manufacturing technologies. Since 2010, we have expanded our operational footprint to over 30 countries, delivering elite-level equipment that empowers defense and security professionals worldwide.
              </p>
            </div>
          </SlideIn>

          <SlideIn from="right" delay={0.2}>
            <div className="relative h-[600px] w-full rounded border border-white/10 group overflow-hidden">
              <img src="/aa-100.png" alt="Tactical Manufacturing" className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-forge-black to-transparent opacity-80" />

              {/* Stats Overlay */}
              <div className="absolute bottom-0 left-0 w-full p-8 grid grid-cols-2 gap-6 bg-forge-black/80 backdrop-blur-md border-t border-white/10">
                {[
                  { label: "YEARS EXP", val: "34", suffix: "+" },
                  { label: "COUNTRIES", val: "30", suffix: "+" },
                  { label: "EMPLOYEES", val: "250", suffix: "+" },
                  { label: "PRECISION", val: "99", suffix: "%" }
                ].map((stat, i) => (
                  <div key={i} className="relative group overflow-hidden">
                    <span className="text-4xl md:text-5xl font-display text-amber-fire mb-1 block flex items-end">
                      <Counter value={stat.val} />
                      <span className="text-2xl mb-1 ml-1">{stat.suffix}</span>
                    </span>
                    <p className="spec-label text-[10px] opacity-80">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="bg-steel-dark/30 py-24 border-y border-white/5 relative z-10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          <SlideIn from="left">
            <div className="p-12 border-l border-amber-fire bg-forge-black/80 h-full relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-fire/5 blur-3xl rounded-full group-hover:bg-amber-fire/20 transition-all duration-700" />
              <h3 className="text-4xl mb-8 font-display relative z-10">SUPERIOR PROTECTION</h3>
              <p className="text-steel-gray text-lg font-light leading-relaxed uppercase relative z-10">
                To deliver mission-critical gear that exceeds international standards, ensuring the safety and performance of those who serve in the most challenging environments.
              </p>
            </div>
          </SlideIn>
          <SlideIn from="right">
            <div className="p-12 border-l border-white/20 bg-forge-black/80 h-full relative overflow-hidden group">
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full group-hover:bg-white/10 transition-all duration-700" />
              <h3 className="text-4xl mb-8 font-display relative z-10">GLOBAL BENCHMARK</h3>
              <p className="text-steel-gray text-lg font-light leading-relaxed uppercase relative z-10">
                To be the undisputed leader in tactical equipment manufacturing, recognized globally for innovation, reliability, and precision engineering.
              </p>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* CEO Message / Commander's Briefing */}
      <section className="max-w-7xl mx-auto px-6 py-32 relative z-10 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <SlideIn from="bottom">
            <div className="space-y-12">
              <div className="flex flex-col items-center text-center gap-6">
                <h3 className="text-4xl md:text-6xl font-display text-white-pure uppercase tracking-tighter leading-none">MESSAGE FROM <span className="text-amber-fire animate-glow">THE CEO.</span></h3>
              </div>

              <div className="space-y-10">
                <div className="relative text-center md:text-left">
                  <span className="hidden md:block absolute -left-12 top-0 text-7xl font-display text-amber-fire/10 leading-none select-none">"</span>
                  <p className="text-white-pure text-xl md:text-2xl font-light leading-relaxed uppercase tracking-wide italic">
                    I, Muhammad Hammad Arif, CEO of MHA Industry, entered to this business field in 2010. I dedicated much of my early career to the product development department that includes enhancing my skills in draft design, pattern making and product stitching.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <p className="text-steel-gray text-sm md:text-base font-light leading-relaxed uppercase tracking-widest opacity-80">
                    This hands-on experience had been invaluable, allowing me to understand the intricacies of our products and communicate effectively with our customers to meet their exact needs. It also enabled me to guide our staff efficiently when they face challenges.
                  </p>
                  <p className="text-steel-gray text-sm md:text-base font-light leading-relaxed uppercase tracking-widest opacity-80">
                    After spending several years under my father’s supervision, I officially entered the marketing field in 2014 and started my own firm. With over 10 years of field experience, I now lead MHA Industry with complete focus on quality, innovation, and customer satisfaction.
                  </p>
                </div>

                <div className="p-10 bg-amber-fire/5 border border-amber-fire/20 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-2 opacity-5">
                    <Shield size={120} className="text-amber-fire" />
                  </div>
                  <p className="text-white-pure text-lg font-light leading-relaxed uppercase tracking-widest text-center relative z-10">
                    "Since our inception, we have concentrated on developing and producing superior quality tactical gear for military, police, law enforcement, airsoft, paintball, hunting, and the outdoor industry."
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <p className="text-steel-gray text-sm md:text-base font-light leading-relaxed uppercase tracking-widest opacity-80">
                    We are fully committed to comprehend and then meet the exact requirements of our valued clients, consistently exceeding their expectations. Our adherence to timely delivery schedules and competitive pricing has earned us a large and loyal client base worldwide.
                  </p>
                  <p className="text-steel-gray text-sm md:text-base font-light leading-relaxed uppercase tracking-widest opacity-80">
                    Customers find us easy to work with due to our understanding of industry terms, styles, and materials. Often, we can develop products using only photos, website links, and spec sheets, demonstrating our expertise and efficiency.
                  </p>
                </div>

                <div className="pt-16 border-t border-white/5">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex flex-col gap-2 text-center md:text-left">
                      <div className="font-display text-4xl text-white-pure uppercase tracking-tighter mb-1">MUHAMMAD HAMMAD ARIF</div>
                      <div className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em]">CEO, MHA Industry</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="max-w-7xl mx-auto px-6 py-32 relative z-10">
        <SlideIn from="bottom">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-7xl">LEADERSHIP <span className="text-amber-fire">TEAM.</span></h2>
          </div>
        </SlideIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <SlideIn key={i} from="bottom" delay={i * 0.1}>
              <div className="group relative p-8 border border-white/5 bg-steel-dark/40 backdrop-blur-sm hover:border-amber-fire/30 transition-all duration-500 h-full flex flex-col justify-between">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 group-hover:text-amber-fire transition-all font-display text-6xl pointer-events-none select-none">
                  {`0${i + 1}`}
                </div>
                <div>
                  <h4 className="text-2xl mb-2 group-hover:text-amber-fire transition-colors relative z-10">{member.name}</h4>
                  <p className="spec-label text-amber-fire/60 mb-6 relative z-10">{member.role}</p>
                </div>
                <p className="text-sm text-steel-gray font-light leading-relaxed relative z-10 border-t border-white/10 pt-6 mt-auto">{member.desc}</p>
              </div>
            </SlideIn>
          ))}
        </div>
      </section>

      {/* Quality Control Section */}
      <section className="bg-blueprint-blue/10 py-32 overflow-hidden relative z-10 border-t border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(#ff730005_1px,transparent_1px)] [background-size:20px_20px]" />

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center text-center">
            <SlideIn from="bottom">
              <div>
                <h2 className="text-5xl md:text-7xl mb-12 uppercase leading-tight">PRECISION <br />IS NOT <span className="text-white-pure animate-glow">OPTIONAL.</span></h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6 text-left">
                  {[
                    "Stringent Material stress testing",
                    "Computerized Stitch density verification",
                    "Advanced CAD/CAM pattern accuracy",
                    "Final deployment-ready visual inspection"
                  ].map((qc, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-2 h-2 bg-amber-fire rounded-full" />
                      <span className="font-mono text-sm tracking-widest text-steel-gray uppercase">{qc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>
    </div>
  );
};

const CapabilitiesPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Operational Capabilities | MHA Industry Tactical Manufacturing',
    description: 'Explore MHA Industry\'s full manufacturing capabilities — advanced material engineering, laser cutting technology, MOLLE integration, reinforced stitching, OEM development, and multi-stage quality control for tactical and military gear.',
    keywords: 'tactical gear manufacturing capabilities, MOLLE gear manufacturer, laser cutting technology military equipment, tactical vest manufacturing, OEM capabilities Pakistan, advanced military manufacturing, tactical gear R&D, quality control military gear, ballistic gear manufacturing, OEM equipment manufacturing capabilities',
    canonical: 'https://mhaindustry.com/capabilities',
    ogImage: '/hero-1.webp',
  });

  const coreCompetencies = [
    {
      icon: Factory,
      title: "ADVANCED MANUFACTURING",
      desc: "High-volume production facility equipped with automated stitching, laser cutting, and specialized bonding machines.",
      stats: "50,000+ UNITS/MO"
    },
    {
      icon: PenTool,
      title: "R&D & PROTOTYPING",
      desc: "Rapid conceptualization from sketches to physical samples within 7-14 days. Expert pattern making and grading.",
      stats: "20+ NEW DESIGNS/MO"
    },
    {
      icon: Shield,
      title: "QUALITY ASSURANCE",
      desc: "Multi-stage QC protocols including material stress testing, computerized stitch verification, and final inspection.",
      stats: "99.8% DEFECT-FREE"
    },
    {
      icon: Globe,
      title: "GLOBAL SUPPLY CHAIN",
      desc: "Robust logistics network delivering to 30+ countries with full customs handling and secure transport.",
      stats: "30+ COUNTRIES"
    }
  ];

  const deepDives = [
    {
      title: "Tactical & Military Gear",
      desc: "High-performance operational equipment designed for the most demanding mission environments. Engineered for durability, ergonomics, and mission success.",
      img: "/hero-1.webp"
    },
    {
      title: "Military Medical Gear",
      desc: "Precision-engineered medical solutions for field trauma and emergency response. Built to withstand extreme conditions while ensuring rapid accessibility.",
      img: "/c-55.webp"
    },
    {
      title: "Police & Law Enforcement Gear",
      desc: "Comprehensive specialized gear for urban operations and public safety. Combining advanced protection with maximum operational mobility.",
      img: "/c-888.webp"
    },
    {
      title: "Tactical Accessories",
      desc: "Essential combat support accessories designed for climate protection and high operational readiness.",
      img: "/headwear.png"
    }
  ];

  return (
    <div className="bg-forge-black min-h-screen pt-20 pb-12 relative">
      {/* Background Hero */}
      <section className="relative overflow-hidden pt-16 pb-24 border-b border-white/5">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img src="/hero-1.webp" alt="Capabilities Background" loading="lazy" decoding="async" className="w-full h-full object-cover max-sm:object-right opacity-[0.08] mix-blend-luminosity grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black opacity-90" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SlideIn from="left">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.9] uppercase tracking-tighter text-white-pure">
              OPERATIONAL <br /><span className="text-amber-fire drop-shadow-[0_0_40px_rgba(255,106,0,0.4)]">CAPABILITIES</span>
            </h1>
            <p className="mt-8 font-mono text-white-pure font-bold text-sm md:text-lg tracking-widest uppercase max-w-3xl leading-relaxed">
              DECODING THE INFRASTRUCTURE BEHIND MHA'S MANUFACTURING EXCELLENCE. FROM BLUEPRINT TO BATTLEFIELD.
            </p>
          </SlideIn>
        </div>
      </section>

      {/* Core Competencies */}
      <section className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coreCompetencies.map((comp, i) => (
            <SlideIn key={i} from="bottom" delay={i * 0.1}>
              <div className="p-8 border border-white/10 bg-steel-dark/20 backdrop-blur-md group hover:border-amber-fire/40 transition-all duration-500 h-full flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 border border-amber-fire/30 flex items-center justify-center mb-8 text-amber-fire group-hover:scale-110 transition-transform duration-500">
                    <comp.icon size={28} />
                  </div>
                  <h3 className="text-xl font-display mb-4 text-white-pure">{comp.title}</h3>
                  <p className="text-steel-gray text-sm font-light leading-relaxed mb-8 uppercase tracking-wider">{comp.desc}</p>
                </div>
                <div className="pt-6 border-t border-white/5">
                  <span className="font-mono text-[10px] text-amber-fire/60 block mb-1">METRIC_0{i + 1}</span>
                  <span className="font-display text-2xl text-amber-fire">{comp.stats}</span>
                </div>
              </div>
            </SlideIn>
          ))}
        </div>
      </section>

      <StrategicCapabilities />

      {/* Detailed Capabilities */}
      <section className="bg-steel-dark/10 py-32 border-y border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <h2 className="text-4xl md:text-6xl font-display uppercase tracking-wider text-white-pure text-center mb-24">
              SPECIALIZED <span className="text-amber-fire">PRODUCTION</span>
            </h2>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
            {deepDives.map((dive, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.1}>
                <div className="relative group overflow-hidden rounded border border-white/5 bg-forge-black">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={dive.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-40 group-hover:opacity-100" alt={dive.title} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
                    <h4 className="text-3xl font-display text-white-pure mb-4 uppercase tracking-tight">{dive.title}</h4>
                    <p className="text-steel-gray text-sm font-light leading-relaxed uppercase tracking-widest max-w-lg">
                      {dive.desc}
                    </p>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack / Infrastructure */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="flex flex-col">
            <SlideIn from="left">
              <h2 className="text-5xl md:text-7xl mb-12 uppercase leading-tight">PRECISION <br />TERMINOLOGY.</h2>
            </SlideIn>
            <div className="space-y-12">
              {[
                { num: "01", title: "CAD/CAM PATTERNING", desc: "DIGITAL DRAFTING FOR PERFECT SYMMETRY AND ZERO-WASTE MATERIAL OPTIMIZATION." },
                { num: "02", title: "AUTOMATED STITCHING", desc: "CONSISTENT TENSION AND DENSITY ACROSS ALL STRESS POINTS FOR MAXIMUM FIELD RELIABILITY." },
                { num: "03", title: "ULTRASONIC WELDING", desc: "ADVANCED BONDING FOR WATERPROOF SEAMS AND LIGHTWEIGHT CONSTRUCTION." },
                { num: "04", title: "LASER-CUT PRECISION", desc: "MICRON-ACCURATE CUTTING OF SYNTHETIC TEXTILES ENSURES ZERO FRAYING AND PERFECT MODULAR ATTACHMENTS." },
                { num: "05", title: "THERMAL BONDING", desc: "REINFORCED STRUCTURAL SEAMS UTILIZING HIGH-TEMPERATURE BONDING FOR SUPERIOR TEAR RESISTANCE." }
              ].map((item, idx) => (
                <SlideIn key={idx} from="left" delay={0.2 + idx * 0.1}>
                  <div className="flex gap-8">
                    <div className="font-display text-4xl text-white/10">{item.num}</div>
                    <div>
                      <h4 className="text-xl font-display text-amber-fire mb-2">{item.title}</h4>
                      <p className="text-steel-gray text-sm uppercase tracking-widest font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </SlideIn>
              ))}
            </div>
          </div>

          <SlideIn from="right">
            <div className="relative aspect-square border border-white/10 p-4">
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-amber-fire" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-amber-fire" />
              <div className="w-full h-full bg-steel-dark/20 flex flex-col items-center justify-center p-12 text-center relative overflow-hidden">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute opacity-5 text-amber-fire"
                >
                  <Settings size={300} />
                </motion.div>
                <Cpu className="text-amber-fire mb-8 relative z-10" size={60} />
                <h4 className="text-2xl font-display mb-4 relative z-10">INDUSTRY 4.0 READY</h4>
                <p className="text-steel-gray text-sm uppercase tracking-widest font-light relative z-10">
                  OUR MANUFACTURING FACILITY IS EQUIPPED WITH THE LATEST SMART PRODUCTION TECHNOLOGIES TO ENSURE FULL TRACEABILITY AND UNMATCHED QUALITY.
                </p>
              </div>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-amber-fire py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
          <SlideIn from="left">
            <div className="text-forge-black">
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tighter mb-4">LET'S BUILD YOUR BRAND TOGETHER</h2>
              <p className="font-mono text-sm uppercase tracking-[0.2em] font-bold opacity-70">LET'S START YOUR MANUFACTURING PROJECT TODAY.</p>
            </div>
          </SlideIn>
          <SlideIn from="right">
            <MagneticButton>
              <Link to="/quote" className="bg-forge-black text-amber-fire px-12 py-5 font-display text-xl uppercase tracking-widest hover:shadow-[0_0_40px_rgba(0,0,0,0.3)] transition-all">
                GET STARTED
              </Link>
            </MagneticButton>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};

const MaterialsPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Manufacturing Process & Materials | MHA Industry',
    description: 'MHA Industry uses ballistic-grade nylon, flame-retardant fabrics, and high-abrasion textiles. Our precision manufacturing process includes laser cutting technology, automated stitching, and rigorous field testing for every tactical product.',
    keywords: 'tactical gear materials, ballistic nylon manufacturer, flame retardant tactical gear, MOLLE webbing manufacturer, tactical gear production process, military fabric supplier, high abrasion tactical fabric, ripstop tactical gear, waterproof military gear, manufacturing process tactical equipment',
    canonical: 'https://mhaindustry.com/process',
    ogImage: '/hero-2.webp',
  });
  return (
    <div className="bg-forge-black min-h-screen pt-20 pb-12 relative">
      {/* Background Hero */}
      <section className="relative overflow-hidden pt-16 pb-24 border-b border-white/5">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img src="/h-3.webp" alt="Background" className="w-full h-full object-cover max-sm:object-right opacity-[0.08] mix-blend-luminosity grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black opacity-90" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SlideIn from="left">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.9] uppercase tracking-tighter text-white-pure">
              MATERIALS &amp; <span className="text-amber-fire drop-shadow-[0_0_40px_rgba(255,106,0,0.4)]">PROCESS</span>
            </h1>
          </SlideIn>
          <SlideIn from="right" delay={0.2}>
            <p className="mt-8 max-w-2xl font-mono text-white-pure font-bold text-sm md:text-lg tracking-widest uppercase leading-relaxed">
              Every product we manufacture undergoes a rigorous multi-stage process — from raw material selection to final deployment-ready packaging.
            </p>
          </SlideIn>
        </div>
      </section>

      {/* PREMIUM MATERIALS */}
      <section className="max-w-7xl mx-auto px-6 py-24 relative z-10 border-b border-white/5">
        <div className="flex items-center gap-6 mb-16">
          <SlideIn from="left">
            <h2 className="text-3xl md:text-4xl font-display uppercase tracking-wider text-white-pure">
              PREMIUM <span className="text-amber-fire">MATERIALS</span>
            </h2>
          </SlideIn>
          <SlideIn from="right" className="flex-grow">
            <div className="h-[1px] w-full bg-white/5" />
          </SlideIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "CORDURA® 500D/1000D", desc: "Military-grade abrasion resistance and durability." },
            { title: "YKK® ZIPPERS", desc: "The global standard for reliable, high-performance fastening." },
            { title: "DURAFLEX® BUCKLES", desc: "Mission-critical hardware engineered for extreme conditions." },
            { title: "NYLON WEBBING", desc: "High-tensile strength webbing for heavy load-bearing gear." },
            { title: "MOISTURE-WICKING MESH", desc: "Breathable comfort linings for extended operational use." },
            { title: "DWR & FR COATINGS", desc: "Advanced water repellent and flame retardant treatments." },
          ].map((item, i) => (
            <SlideIn key={i} from="bottom" delay={i * 0.1}>
              <div className="p-10 border border-white/5 bg-steel-dark/20 backdrop-blur-sm hover:border-amber-fire/30 transition-all duration-500 h-full group">
                <h4 className="text-xl font-display text-amber-fire mb-4">{item.title}</h4>
                <p className="text-steel-gray text-sm font-light leading-relaxed">{item.desc}</p>
              </div>
            </SlideIn>
          ))}
        </div>
      </section>

      {/* CORE TECHNOLOGIES */}
      <section className="py-24 relative z-10 border-b border-white/5 bg-steel-dark/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <SlideIn from="bottom">
            <div className="text-center mb-20">
              <span className="font-mono text-[10px] tracking-[0.4em] text-amber-fire/60 uppercase mb-4 block">ENGINEERING STANDARDS</span>
              <h2 className="text-3xl md:text-4xl font-display uppercase tracking-wider text-white-pure">
                CORE <span className="text-amber-fire">TECHNOLOGIES</span>
              </h2>
            </div>
          </SlideIn>

          {/* Large faint watermark */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-[0.03] pointer-events-none flex items-center justify-center -z-10 scale-150">
            <Settings size={400} className="text-amber-fire absolute" />
            <Shield size={150} className="text-amber-fire absolute" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {[
              { icon: Target, title: "PRECISION LASER CUTTING", desc: "Ensures clean, cauterized edges and micron-accurate patterns." },
              { icon: Box, title: "3D PROTOTYPING", desc: "Advanced modeling for ergonomic fit and field functionality." },
              { icon: Activity, title: "AUTOMATED BARTACKING", desc: "Reinforced stitching at all critical high-stress points." },
              { icon: Grid, title: "MOLLE INTEGRATION", desc: "Expert modular systems for maximum field versatility." },
            ].map((tech, i) => {
              const Icon = tech.icon;
              return (
                <SlideIn key={i} from="bottom" delay={i * 0.15}>
                  <div className="flex flex-col items-center text-center group h-full">
                    <div className="w-20 h-20 rounded-full border border-amber-fire/30 flex items-center justify-center mb-8 bg-forge-black group-hover:border-amber-fire group-hover:shadow-[0_0_30px_rgba(255,106,0,0.2)] transition-all duration-500 relative">
                      <div className="absolute inset-0 bg-amber-fire/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500" />
                      <Icon className="text-amber-fire relative z-10" size={28} />
                    </div>
                    <h4 className="text-lg font-display text-white-pure mb-4 uppercase tracking-widest leading-tight">{tech.title}</h4>
                    <p className="text-steel-gray text-sm font-light leading-relaxed max-w-[250px] mx-auto">{tech.desc}</p>
                  </div>
                </SlideIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* MANUFACTURING WORKFLOW */}
      <section className="bg-[#151816] py-32 relative z-10 overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="right">
            <div className="flex flex-col items-center gap-6 mb-32 justify-center">
              <div className="h-[1px] w-24 bg-white/5" />
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter text-white-pure text-center leading-none">
                MANUFACTURING <span className="text-amber-fire animate-glow">PROTOCOL.</span>
              </h2>
            </div>
          </SlideIn>

          <div className="relative">
            {/* Main Path Connector (Vertical on mobile, zigzag path logical on desktop) */}
            <div className="absolute left-[15px] top-0 bottom-0 w-[1px] bg-white/5 md:left-1/2 md:-translate-x-1/2 z-0" />

            <div className="space-y-24 relative z-10">
              {[
                { num: "01", title: "INQUIRY", desc: "Initial consultation on tactical requirements and operational objectives." },
                { num: "02", title: "ANALYSIS", desc: "Evaluating load-bearing factors, environmental stressors, and material viability." },
                { num: "03", title: "DESIGN", desc: "Technical sketches, visual blueprints, and CAD drafting of prototypes." },
                { num: "04", title: "SELECTION", desc: "Sourcing mission-critical fabrics, high-tensile hardware, and specialized coatings." },
                { num: "05", title: "PATTERNING", desc: "Precision drafting, size grading, and automated marker optimization." },
                { num: "06", title: "PROTOTYPE", desc: "Physical samples engineered for rigorous field testing and ergonomic verification." },
                { num: "07", title: "QC PHASE I", desc: "Initial multi-point inspection of materials, stitch density, and pattern accuracy." },
                { num: "08", title: "ADJUSTMENT", desc: "Refining designs based on physical prototype data and field feedback loops." },
                { num: "09", title: "PACKAGING", desc: "Secure, moisture-controlled packing engineered for international transit." },
                { num: "10", title: "DEPLOYMENT", desc: "Coordinating global shipping through secure logistics and tracking networks." },
                { num: "11", title: "SUPPORT", desc: "Continuous technical feedback and post-deployment operational support." },
              ].map((step, i) => (
                <SlideIn key={i} from={i % 2 === 0 ? "left" : "right"} delay={i * 0.05}>
                  <div className={`flex items-start md:items-center gap-10 group ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* The Node Dot */}
                    <div className="relative z-20 mt-1.5 md:mt-0">
                      <div className="w-8 h-8 rounded-full border border-white/10 bg-[#202522] flex items-center justify-center group-hover:border-amber-fire/50 transition-all duration-500 shadow-[0_0_20px_rgba(255,106,0,0)] group-hover:shadow-[0_0_20px_rgba(255,106,0,0.2)]">
                        <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-amber-fire transition-colors duration-500" />
                      </div>
                      {/* Horizontal Connector Line for Desktop */}
                      <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-12 lg:w-20 h-[1px] bg-white/5 group-hover:bg-amber-fire/30 transition-all duration-500 ${i % 2 === 0 ? 'left-8' : 'right-8'}`} />
                    </div>

                    {/* Content Card */}
                    <div className={`flex-1 max-w-md ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                      <div className={`p-8 border border-white/5 bg-[#202522]/80 backdrop-blur-sm group-hover:border-amber-fire/20 transition-all duration-500 relative ${i % 2 === 0 ? 'hover:translate-x-2' : 'hover:-translate-x-2'}`}>
                        {/* Corner Accents */}
                        <div className={`absolute top-0 w-4 h-4 border-t border-white/10 group-hover:border-amber-fire/40 transition-colors ${i % 2 === 0 ? 'left-0 border-l' : 'right-0 border-r'}`} />

                        <div className={`flex items-baseline gap-4 mb-3 ${i % 2 === 0 ? 'justify-start' : 'md:justify-end'}`}>
                          <span className="font-mono text-xs text-amber-fire/40 tracking-widest">{step.num}</span>
                          <h5 className="font-display text-white-pure text-2xl tracking-tighter uppercase">{step.title}</h5>
                        </div>
                        <p className="text-steel-gray text-xs font-light leading-relaxed uppercase tracking-widest opacity-80">
                          {step.desc}
                        </p>
                      </div>
                    </div>

                    {/* Spacer for Staggered Look */}
                    <div className="hidden md:block flex-1" />
                  </div>
                </SlideIn>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const ImportantNotice = () => {
  return (
    <section className="bg-forge-black py-24 border-t border-white/5 relative overflow-hidden">
      {/* Decorative tactical background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 border-l border-t border-white" />
        <div className="absolute bottom-10 right-10 w-20 h-20 border-r border-b border-white" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <SlideIn from="bottom">
          <div className="flex flex-col items-center mb-12">
            <h3 className="text-white-pure font-display text-3xl uppercase tracking-tighter">Manufacturing Notice</h3>
          </div>

          <div className="relative p-12 bg-steel-dark/10 border border-white/5 backdrop-blur-sm">
            {/* Technical markers in corners */}
            <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-amber-fire" />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-amber-fire" />

            <div className="absolute top-2 right-4 font-mono text-[8px] text-white/20 uppercase tracking-widest">

            </div>

            <p className="font-sans text-white/60 text-sm md:text-base leading-relaxed text-center uppercase tracking-widest font-light">
              MHA Industry operates as a custom manufacturing unit. We do not sell proprietary styles or branded products;
              instead, we manufacture and ship goods strictly according to customer specifications and private branding requirements.
              All images on this website are for reference purposes only, demonstrating the general scope of our craftsmanship.
              We advise all valued customers to ensure that any styles or products requested for production do not infringe upon
              third-party intellectual property rights. MHA Industry shall not be held liable for such infringements and
              reserves the right to discontinue production if any intellectual property conflict arises.
            </p>
          </div>
        </SlideIn>
      </div>
    </section>
  );
};

const ViewCatalogue = () => {
  return (
    <section className="relative bg-forge-black overflow-hidden py-16 md:py-24 border-t border-amber-fire/10">

      {/* Tactical grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:30px_30px] pointer-events-none" />

      {/* Diagonal amber accent bar */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-amber-fire to-transparent opacity-60" />

      {/* Corner markers */}
      <div className="absolute top-8 left-8 w-10 h-10 border-t-2 border-l-2 border-amber-fire/40" />
      <div className="absolute top-8 right-8 w-10 h-10 border-t-2 border-r-2 border-amber-fire/40" />
      <div className="absolute bottom-8 left-8 w-10 h-10 border-b-2 border-l-2 border-amber-fire/40" />
      <div className="absolute bottom-8 right-8 w-10 h-10 border-b-2 border-r-2 border-amber-fire/40" />

      {/* Subtle radial glow behind CTA */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgba(255,106,0,0.07),transparent)] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

        {/* Label */}
        <SlideIn from="bottom">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-16 bg-amber-fire/40" />
            <span className="font-mono text-[10px] tracking-[0.4em] text-amber-fire uppercase">Full Product Range</span>
            <div className="h-[1px] w-16 bg-amber-fire/40" />
          </div>

          {/* Heading */}
          <h2 className="text-5xl sm:text-6xl md:text-8xl font-display uppercase tracking-tighter mb-8 leading-none">
            OUR <span className="text-amber-fire animate-glow">CATALOGUE</span>
          </h2>

          {/* Description */}
          <p className="font-sans text-steel-gray/70 text-lg md:text-xl font-light leading-relaxed max-w-3xl mx-auto mb-6 uppercase tracking-wide">
            Browse our complete range of tactical, military, and law-enforcement grade equipment.
            Every product is manufactured to your exact specifications — from material to branding.
          </p>
          <p className="font-mono text-amber-fire/50 text-xs tracking-[0.3em] uppercase mb-16">
            Custom OEM · Private Label · Full Specification Control
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-12 mb-16 border-y border-white/5 py-10">
            {[
              { val: '200+', label: 'SKUs Available' },
              { val: '50+', label: 'Material Options' },
              { val: '100%', label: 'Custom Branding' },
              { val: '7-21', label: 'Days Lead Time', isRange: true },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-4xl text-amber-fire mb-1">
                  {stat.isRange ? (
                    <>
                      <Counter value="7" duration={1.5} />
                      <span className="mx-1 opacity-50">–</span>
                      <Counter value="21" duration={2} />
                    </>
                  ) : (
                    <Counter value={stat.val} />
                  )}
                </div>
                <div className="font-mono text-[10px] text-steel-gray/60 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/contact"
              className="group relative inline-flex items-center gap-4 bg-amber-fire text-forge-black font-mono text-sm uppercase tracking-[0.2em] px-14 py-5 font-bold hover:shadow-[0_0_60px_rgba(255,106,0,0.6)] transition-all duration-300 overflow-hidden"
            >
              {/* Shimmer sweep */}
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <Mail size={18} />
              REQUEST CATALOGUE
            </Link>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 border border-amber-fire/30 text-amber-fire font-mono text-sm uppercase tracking-[0.2em] px-10 py-5 hover:bg-amber-fire/10 hover:border-amber-fire transition-all duration-300"
            >
              <Mail size={16} />
              REQUEST PHYSICAL COPY
            </a>
          </div>

          {/* Fine print */}
          <p className="font-mono text-[10px] text-steel-gray/30 uppercase tracking-widest mt-10">
            PDF · Updated Quarterly · Available Upon Request
          </p>
        </SlideIn>
      </div>
    </section>
  );
};

const BlogPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Blogs & Insights | Tactical Gear Industry News | MHA Industry',
    description: 'Read the latest insights, manufacturing guides, and industry news from MHA Industry — your trusted tactical gear and military equipment manufacturer.',
    keywords: 'tactical gear blog, military equipment news, OEM manufacturing insights, EMS gear guide, tactical industry blog, law enforcement gear news',
    canonical: 'https://mhaindustry.com/blog',
    ogImage: '/hero-1.webp',
  });

  const blogs = [
    {
      id: 1,
      tag: 'MANUFACTURING',
      date: 'JUN 2025',
      title: 'How We Manufacture MIL-SPEC Tactical Bags from Raw Material to Finished Product',
      excerpt: 'An inside look at our end-to-end production workflow — from 1000D Cordura selection and precision laser cutting to MOLLE integration and multi-stage quality inspection.',
      img: '/pp-1.jpeg',
      readTime: '5 MIN READ',
    },
    {
      id: 2,
      tag: 'OEM INSIGHTS',
      date: 'MAY 2025',
      title: 'Private Label vs OEM: What Every Tactical Brand Needs to Know Before Manufacturing',
      excerpt: 'Choosing between OEM and private label manufacturing can define your brand\'s growth trajectory. We break down the key differences, cost implications, and strategic considerations.',
      img: '/pp-2.jpeg',
      readTime: '7 MIN READ',
    },
    {
      id: 3,
      tag: 'MATERIALS',
      date: 'APR 2025',
      title: 'Cordura vs Ripstop vs Oxford: The Ultimate Guide to Tactical Fabric Selection',
      excerpt: 'Not all tactical fabrics are created equal. We compare the three most popular base materials used in military and law enforcement gear production.',
      img: '/pp-3.jpeg',
      readTime: '6 MIN READ',
    },
    {
      id: 4,
      tag: 'EMS GEAR',
      date: 'MAR 2025',
      title: 'Designing EMS Bags That Save Lives: Key Features Every Paramedic Bag Must Have',
      excerpt: 'Speed, organization, and durability are non-negotiable in EMS operations. Here\'s a deep-dive into what separates a professional paramedic bag from the rest.',
      img: '/pp-4.jpeg',
      readTime: '5 MIN READ',
    },
    {
      id: 5,
      tag: 'INDUSTRY NEWS',
      date: 'FEB 2025',
      title: 'MHA Industry at EMS World Expo USA 2025: Key Takeaways',
      excerpt: 'We joined thousands of emergency medical professionals in Las Vegas. Here\'s what we learned about the evolving needs of first responders globally.',
      img: '/pp-5.jpeg',
      readTime: '4 MIN READ',
    },
    {
      id: 6,
      tag: 'QUALITY CONTROL',
      date: 'JAN 2025',
      title: 'Our 7-Stage QC Process: Why Every MHA Product Passes International Standards',
      excerpt: 'Quality is not a checkpoint — it\'s embedded in every stage of our production. From pattern grading to stress testing, we explain how we maintain zero-defect output.',
      img: '/pp-6.jpeg',
      readTime: '6 MIN READ',
    },
  ];

  return (
    <div className="bg-forge-black min-h-screen pt-20 pb-12 relative">

      {/* Background Hero */}
      <section className="relative overflow-hidden pt-16 pb-28 border-b border-white/5">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img src="/hero-4.webp" alt="Blog Background" className="w-full h-full object-cover max-sm:object-right opacity-[0.08] mix-blend-luminosity grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black opacity-90" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SlideIn from="left">
            <span className="font-mono text-[10px] tracking-[0.5em] text-amber-fire uppercase mb-6 block">MHA INDUSTRY · INSIGHTS &amp; UPDATES</span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.9] uppercase tracking-tighter text-white-pure">
              TACTICAL <span className="text-amber-fire drop-shadow-[0_0_15px_rgba(255,106,0,0.2)]">INTEL.</span>
            </h1>
            <p className="mt-8 max-w-3xl font-sans text-steel-gray text-base md:text-lg font-light leading-relaxed">
              Industry insights, manufacturing guides, and gear intelligence from MHA Industry — your front-line partner in tactical equipment manufacturing.
            </p>
          </SlideIn>
          <SlideIn from="bottom" delay={0.2}>
            <div className="mt-10 flex items-center gap-6 border-t border-white/5 pt-8">
              <div className="flex gap-3">
                {['ALL', 'MANUFACTURING', 'OEM INSIGHTS', 'MATERIALS', 'EMS GEAR', 'QUALITY CONTROL'].map((tag) => (
                  <span key={tag} className="font-mono text-[9px] px-4 py-1.5 border border-white/10 text-white/40 uppercase tracking-widest hover:border-amber-fire/40 hover:text-amber-fire transition-all cursor-default">{tag}</span>
                ))}
              </div>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 relative z-10">

        {/* Coming Soon Banner */}
        <SlideIn from="bottom">
          <div className="mb-16 p-6 border border-amber-fire/20 bg-amber-fire/5 flex items-center gap-6 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-amber-fire to-transparent opacity-50" />
            <div className="w-1.5 h-1.5 bg-amber-fire animate-pulse flex-shrink-0" />
            <p className="font-mono text-[11px] text-amber-fire/80 uppercase tracking-[0.2em]">
              This section is under active development. Full articles, author profiles, and search functionality will be available soon.
            </p>
          </div>
        </SlideIn>

        {/* Featured Post */}
        <SlideIn from="bottom">
          <div className="mb-12 group relative border border-white/5 hover:border-amber-fire/30 transition-all duration-700 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-80 lg:h-auto overflow-hidden">
                <img src={blogs[0].img} alt={blogs[0].title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-70 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-forge-black/80 lg:block hidden" />
                <div className="absolute inset-0 bg-gradient-to-t from-forge-black/80 to-transparent lg:hidden" />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-12 bg-steel-dark/20">
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-mono text-[9px] px-3 py-1 bg-amber-fire text-forge-black uppercase tracking-widest font-black">{blogs[0].tag}</span>
                  <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest">{blogs[0].date}</span>
                  <span className="font-mono text-[9px] text-white/20 uppercase tracking-widest">{blogs[0].readTime}</span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl lg:text-4xl text-white-pure uppercase leading-tight mb-6 group-hover:text-amber-fire transition-colors duration-500">{blogs[0].title}</h2>
                <p className="font-sans text-steel-gray text-sm leading-relaxed mb-8">{blogs[0].excerpt}</p>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] text-amber-fire uppercase tracking-widest border border-amber-fire/30 px-5 py-3 w-fit hover:bg-amber-fire/10 transition-all cursor-default">
                  COMING SOON <ChevronRight size={12} />
                </span>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-amber-fire group-hover:w-full transition-all duration-700" />
          </div>
        </SlideIn>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.slice(1).map((post, i) => (
            <SlideIn key={post.id} from="bottom" delay={i * 0.08}>
              <div className="group relative border border-white/5 hover:border-amber-fire/30 transition-all duration-700 overflow-hidden flex flex-col h-full bg-steel-dark/10 hover:bg-steel-dark/20">
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={post.img}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-60 group-hover:opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-steel-dark via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 font-mono text-[8px] px-3 py-1.5 bg-amber-fire text-forge-black uppercase tracking-widest font-black">{post.tag}</span>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest">{post.date}</span>
                    <div className="w-1 h-1 bg-white/10 rounded-full" />
                    <span className="font-mono text-[9px] text-white/20 uppercase tracking-widest">{post.readTime}</span>
                  </div>
                  <h3 className="font-display text-lg md:text-xl text-white-pure uppercase leading-tight mb-4 group-hover:text-amber-fire transition-colors duration-500 flex-1">{post.title}</h3>
                  <p className="font-sans text-steel-gray text-xs leading-relaxed mb-6 line-clamp-2">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] text-white/30 uppercase tracking-widest hover:text-amber-fire transition-colors cursor-default">
                    COMING SOON <ChevronRight size={10} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-amber-fire group-hover:w-full transition-all duration-700" />
              </div>
            </SlideIn>
          ))}
        </div>

        {/* Subscribe / Stay Updated */}
        <SlideIn from="bottom">
          <div className="mt-24 p-12 md:p-20 border border-white/5 bg-steel-dark/10 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber-fire/30" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-amber-fire/30" />
            <span className="font-mono text-[10px] tracking-[0.4em] text-amber-fire uppercase block mb-4">Stay in the Loop</span>
            <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter text-white-pure mb-6">
              MORE <span className="text-amber-fire">CONTENT INCOMING.</span>
            </h2>
            <p className="text-steel-gray font-sans text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto mb-10 uppercase tracking-wide">
              We are actively building our knowledge base. Detailed articles on tactical manufacturing, material science, and OEM strategies are in development.
            </p>
            <Link to="/contact" className="group relative inline-flex items-center gap-4 bg-amber-fire text-forge-black font-mono text-sm uppercase tracking-[0.2em] px-10 py-4 font-bold hover:shadow-[0_0_40px_rgba(255,106,0,0.4)] transition-all overflow-hidden">
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              GET IN TOUCH
              <ChevronRight size={18} />
            </Link>
          </div>
        </SlideIn>
      </section>
    </div>
  );
};


const QuoteForm = ({ isDrawer = false, productName = "" }: { isDrawer?: boolean, productName?: string }) => {
  return (
    <div className={`${isDrawer ? 'p-0' : 'bg-steel-dark/30 border border-white/5 p-8 md:p-16 backdrop-blur-md'} relative overflow-hidden`}>
      {!isDrawer && (
        <>
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber-fire/30" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-amber-fire/30" />
        </>
      )}

      <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
        <div className={`grid grid-cols-1 ${isDrawer ? 'gap-6' : 'md:grid-cols-2 gap-10'}`}>
          <div className="space-y-3">
            <label className="spec-label block text-[10px]">PROJECT NAME / ID</label>
            <input type="text" className="blueprint-input py-3" placeholder="e.g. TACTICAL VEST V2" defaultValue={productName} />
          </div>
          <div className="space-y-3">
            <label className="spec-label block text-[10px]">COMPANY NAME</label>
            <input type="text" className="blueprint-input py-3" placeholder="Your Organization" />
          </div>
        </div>

        <div className={`grid grid-cols-1 ${isDrawer ? 'gap-6' : 'md:grid-cols-2 gap-10'}`}>
          <div className="space-y-3">
            <label className="spec-label block text-[10px]">PRIMARY MATERIAL</label>
            <div className="relative">
              <select className="blueprint-input py-3 appearance-none bg-forge-black w-full">
                <option>CORDURA® 500D</option>
                <option>CORDURA® 1000D</option>
                <option>NYLON 600D</option>
                <option>LASER CUT LAMINATE</option>
                <option>CUSTOM FABRIC</option>
              </select>
              <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-amber-fire/40 pointer-events-none" size={14} />
            </div>
          </div>
          <div className="space-y-3">
            <label className="spec-label block text-[10px]">TARGET QUANTITY</label>
            <input type="number" className="blueprint-input py-3" placeholder="100" />
          </div>
        </div>

        <div className="space-y-3">
          <label className="spec-label block text-[10px]">DETAILED SPECIFICATIONS</label>
          <textarea className="blueprint-input min-h-[150px] py-4" placeholder="Dimensions, color requirements, special hardware, branding details..." />
        </div>

        <div className="pt-4">
          <button type="submit" className="group relative inline-flex items-center justify-center gap-4 bg-amber-fire text-forge-black font-mono text-[11px] uppercase tracking-[0.2em] px-10 py-4 font-bold hover:shadow-[0_0_40px_rgba(255,106,0,0.4)] transition-all overflow-hidden w-full">
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            TRANSMIT SPECIFICATIONS
            <ArrowRight size={16} />
          </button>
        </div>
      </form>
    </div>
  );
};

const QuoteDrawer = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const isOpen = searchParams.get('quote') === 'open';
  const productName = searchParams.get('product');
  const productImage = searchParams.get('image');

  if (isPakistan) return null;

  const closeDrawer = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete('quote');
    newParams.delete('product');
    newParams.delete('image');
    setSearchParams(newParams);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-forge-black/80 backdrop-blur-md z-[2000] transform-gpu"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-xl bg-forge-black border-l border-white/5 z-[2100] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 z-30 bg-forge-black/90 backdrop-blur-md border-b border-white/5 p-8 flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] tracking-[0.4em] text-amber-fire uppercase block mb-1">Secure Protocol</span>
                <h2 className="text-3xl font-display text-white-pure tracking-tighter uppercase">Request <span className="text-amber-fire">Quote</span></h2>
              </div>
              <button
                onClick={closeDrawer}
                className="p-3 border border-white/10 text-white/40 hover:text-amber-fire hover:border-amber-fire transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-8">
              {/* Product Preview if available */}
              {productName && (
                <div className="mb-8 p-4 bg-steel-dark/50 border border-white/5 flex items-center gap-6 group">
                  <div className="w-24 h-24 bg-forge-black p-2 flex-shrink-0">
                    <img
                      src={productImage || '/placeholder.png'}
                      alt={productName}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-[8px] text-amber-fire/60 uppercase tracking-widest mb-1">Inquiry for Product</span>
                    <h3 className="text-xl text-white-pure uppercase tracking-tight">{productName}</h3>
                    <div className="mt-2 h-[1px] w-12 bg-amber-fire/30 group-hover:w-full transition-all duration-700" />
                  </div>
                </div>
              )}

              <div className="mb-10 p-6 bg-amber-fire/5 border-l-2 border-amber-fire relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-[0.05] pointer-events-none">
                  <Shield size={100} />
                </div>
                <p className="font-mono text-[10px] leading-relaxed text-steel-gray uppercase tracking-widest">
                  Our engineering team reviews all specifications within 24 hours. Provide detailed metrics for accurate manufacturing estimates.
                </p>
              </div>

              <QuoteForm isDrawer={true} productName={productName || ""} />

              <div className="mt-12 pt-8 border-t border-white/5 text-center">
                <p className="font-mono text-[9px] text-white/20 uppercase tracking-[0.3em]">
                  MHA Industry · Manufacturing Excellence · ISO 9001 Certified
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const QuotePage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Request a Quote | OEM Tactical Gear Manufacturing | MHA Industry',
    description: 'Request a manufacturing quote from MHA Industry. We offer OEM, private label, and custom tactical gear production. Fast response within 12 hours. Serving global brands, distributors, and government contractors.',
    keywords: 'tactical gear quote, OEM tactical gear quote, private label military gear quote, custom military equipment quote, bulk tactical gear order, tactical gear manufacturer quote, military equipment supplier quote, OEM gear quote, law enforcement gear quote',
    canonical: 'https://mhaindustry.com/quote',
    ogImage: '/hero-1.webp',
  });
  const [searchParams] = useSearchParams();
  const productName = searchParams.get('product');
  const productImage = searchParams.get('image');

  return (
    <div className="bg-forge-black min-h-screen pt-20">
      <section className="relative overflow-hidden py-24">
        {/* Background elements */}
        <div className="absolute inset-0 z-0">
          <img src={productImage || "/hero-4.webp"} className="w-full h-full object-cover opacity-10 grayscale" alt="Background" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black" />
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center mb-16">
          <SlideIn from="bottom">
            <h1 className="text-5xl md:text-8xl font-display uppercase tracking-tighter mb-6 leading-tight">
              {productName ? <>INQUIRY FOR <span className="text-amber-fire">{productName}</span></> : <>REQUEST A <span className="text-amber-fire">QUOTE.</span></>}
            </h1>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light uppercase tracking-widest max-w-2xl mx-auto">
              Provide your project specifications below. Our engineering team will review your requirements and provide a detailed manufacturing estimate.
            </p>
          </SlideIn>
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-20">
          <SlideIn from="bottom" delay={0.2}>
            <QuoteForm productName={productName || ""} />
          </SlideIn>
        </div>
      </section>
    </div>
  );
};

const OEMPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'OEM & Private Label Tactical Gear | Build Your Brand | MHA Industry',
    description: 'Launch your own tactical gear brand with MHA Industry — a direct OEM manufacturer offering private label, custom branding, fabric selection, and export-ready production. Trusted by global distributors in USA and Europe.',
    keywords: 'OEM tactical gear manufacturer, private label tactical gear, tactical gear private label Pakistan, custom tactical gear branding, OEM military equipment, private label military bags, OEM gear, tactical brand manufacturer, build tactical brand, OEM manufacturer Sialkot, custom logo tactical gear, bulk tactical gear OEM, tactical gear distributor manufacturer',
    canonical: 'https://mhaindustry.com/oem',
    ogImage: '/h-4.webp',
  });


  return (
    <div className="bg-forge-black min-h-screen pt-20">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img src="/h-4.webp" className="w-full h-full object-cover opacity-20 grayscale scale-110 animate-pulse-slow" alt="OEM Hero" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <SlideIn from="bottom">
            <h1 className="text-5xl md:text-8xl font-display leading-[0.9] mb-8 uppercase tracking-tighter max-w-5xl mx-auto">
              BUILD YOUR OWN <span className="text-amber-fire drop-shadow-[0_0_40px_rgba(255,106,0,0.4)]">TACTICAL BRAND.</span>
            </h1>
            <p className="font-mono text-white-pure font-bold text-sm md:text-lg tracking-widest uppercase max-w-3xl mx-auto leading-relaxed mb-12">
              Manufacturer of tactical gear, EMS medical bags, and law enforcement equipment — trusted by global distributors and private brands.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-12 font-mono text-xs md:text-sm text-amber-fire/90 tracking-widest uppercase">
              <span>OEM</span>
              <span className="text-white/20">|</span>
              <span>Private Label</span>
              <span className="text-white/20">|</span>
              <span>Custom Manufacturing</span>
              <span className="text-white/20">|</span>
              <span>Export Ready Production</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto">
                <span>GET OEM QUOTE</span>
              </Link>
              <Link to="/contact" className="btn-outline px-10 py-4 w-full sm:w-auto">
                START PRIVATE LABEL PROJECT
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap justify-center gap-8 text-white/40">
              {[
                "30+ Years Manufacturing Experience",
                "In-House Production Facility",
                "Global Export Capability"
              ].map((trust, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Shield size={14} className="text-amber-fire/60" />
                  <span className="font-mono text-[9px] uppercase tracking-widest">{trust}</span>
                </div>
              ))}
            </div>
          </SlideIn>
        </div>
      </section>

      {/* 2. PROBLEM / SOLUTION SECTION */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <SlideIn from="left">
              <div className="p-12 border border-red-500/10 bg-red-500/5 backdrop-blur-sm h-full">
                <h2 className="text-4xl font-display mb-8 uppercase text-white-pure">WHY MOST TACTICAL <br /><span className="text-red-500">BRANDS STRUGGLE.</span></h2>
                <p className="text-steel-gray/60 mb-10 text-sm uppercase tracking-widest leading-relaxed">
                  Many brands fail because they rely on trading companies or inconsistent suppliers with no direct oversight.
                </p>
                <div className="space-y-6">
                  {[
                    "Poor stitching quality & weak construction",
                    "No real factory control or transparency",
                    "Delayed shipments & broken timelines",
                    "Limited customization options",
                    "No R&D or prototyping support"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className="w-2 h-2 bg-red-500/40 rounded-full" />
                      <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest group-hover:text-white/60 transition-colors">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SlideIn>

            <SlideIn from="right">
              <div className="p-12 border border-amber-fire/20 bg-amber-fire/5 backdrop-blur-sm h-full">
                <h2 className="text-4xl font-display mb-8 uppercase text-white-pure">DIRECT FACTORY <br /><span className="text-amber-fire">SOLUTIONS.</span></h2>
                <p className="text-steel-gray/60 mb-10 text-sm uppercase tracking-widest leading-relaxed">
                  At MHA Tactical, you work directly with the manufacturer. No middlemen, full transparency, total control.
                </p>
                <div className="space-y-6">
                  {[
                    "Controlled in-house production lines",
                    "Consistent global quality standards",
                    "Full OEM customization freedom",
                    "Fast sampling & R&D development",
                    "Direct factory floor communication"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className="w-2 h-2 bg-amber-fire rounded-full animate-pulse" />
                      <span className="font-mono text-[10px] text-white/80 uppercase tracking-widest">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* 3. OEM CAPABILITIES */}
      <section className="bg-steel-dark/20 py-32 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center mb-20">
          <SlideIn from="bottom">
            <h2 className="text-5xl md:text-7xl mb-8 uppercase font-display tracking-tight">COMPLETE PRIVATE <span className="text-amber-fire">LABEL SOLUTIONS.</span></h2>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light uppercase tracking-widest max-w-2xl mx-auto opacity-70">
              We turn your idea into a fully branded tactical product line.
            </p>
          </SlideIn>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            { title: "BRANDING", desc: "Custom logo printing & high-density embroidery", icon: <Tag size={24} /> },
            { title: "FABRICS", desc: "Premium fabric & color selection from global mills", icon: <Layers size={24} /> },
            { title: "MODIFICATION", desc: "Product structural & functional modifications", icon: <Settings size={24} /> },
            { title: "PACKAGING", desc: "Custom packaging & specialized branding design", icon: <Box size={24} /> },
            { title: "RETAIL-READY", desc: "Barcode & retail labeling for global markets", icon: <X size={24} /> }
          ].map((cap, i) => (
            <SlideIn key={i} from="bottom" delay={i * 0.1}>
              <div className="p-8 border border-white/5 bg-forge-black group hover:border-amber-fire/30 transition-all duration-500 h-full flex flex-col text-center">
                <div className="text-amber-fire/60 mb-6 group-hover:text-amber-fire transition-colors flex justify-center">
                  {cap.icon}
                </div>
                <h3 className="text-lg mb-3 text-white-pure tracking-tight">{cap.title}</h3>
                <p className="font-mono text-[9px] text-white/30 uppercase tracking-[0.2em] leading-relaxed group-hover:text-white/60 transition-colors">
                  {cap.desc}
                </p>
              </div>
            </SlideIn>
          ))}
        </div>
      </section>

      {/* 4. PRODUCT CATEGORIES */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <SlideIn from="left">
              <div>
                <h2 className="text-5xl md:text-7xl mb-8 uppercase font-display leading-tight">YOUR BRAND CAN <span className="text-white-pure">INCLUDE:</span></h2>
                <div className="space-y-4">
                  {[
                    "Custom Logo Printing",
                    "Embroidered Logos & Patches",
                    "Rubber/PVC Patches",
                    "Private Label Branding",
                    "OEM & ODM Manufacturing"
                  ].map((cat, i) => (
                    <div key={i} className="flex items-center gap-6 p-4 border border-white/5 bg-steel-dark/30 hover:border-amber-fire/20 transition-all">
                      <div className="font-mono text-xs text-amber-fire/40">0{i + 1}</div>
                      <span className="font-mono text-xs text-steel-gray uppercase tracking-widest">{cat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SlideIn>
            <SlideIn from="right" delay={0.2}>
              <div className="relative aspect-square border border-white/10 overflow-hidden">
                <img src="/h-1.webp" className="w-full h-full object-cover grayscale opacity-40" alt="Tactical Gear" />
                <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 border border-amber-fire/10 rounded-full animate-ping" />
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* 5. MANUFACTURING STRENGTH */}
      <section className="bg-blueprint-blue/10 py-32 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ff730003_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <SlideIn from="bottom">
              <h2 className="text-4xl md:text-6xl mb-6 uppercase font-display">FACTORY-LEVEL CONTROL. <br /><span className="text-amber-fire">GLOBAL EXPORT STANDARD.</span></h2>
            </SlideIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Fully in-house production facility",
              "Precision cutting & stitching systems",
              "MOLLE system integration expertise",
              "Reinforced stress-tested manufacturing",
              "Multi-stage quality inspection",
              "Custom R&D development labs"
            ].map((strength, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.1}>
                <div className="flex items-center gap-4 p-6 border border-white/5 bg-forge-black group hover:border-amber-fire/20 transition-all">
                  <div className="w-1.5 h-1.5 bg-amber-fire rotate-45" />
                  <span className="font-mono text-[10px] text-white/60 uppercase tracking-widest group-hover:text-white-pure transition-colors">{strength}</span>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OEM PROCESS */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <SlideIn from="bottom">
              <h2 className="text-5xl md:text-7xl uppercase font-display">HOW WE <span className="text-amber-fire">WORK WITH YOU.</span></h2>
            </SlideIn>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
              {[
                { step: "Step 1", title: "Inquiry", desc: "Send your product idea or reference sample" },
                { step: "Step 2", title: "Development", desc: "Our R&D team creates prototype & samples" },
                { step: "Step 3", title: "Approval", desc: "You review, request changes if needed" },
                { step: "Step 4", title: "Production", desc: "Mass production under strict QC" },
                { step: "Step 5", title: "Delivery", desc: "Export-ready packaging & shipping worldwide" }
              ].map((proc, i) => (
                <SlideIn key={i} from="bottom" delay={i * 0.1}>
                  <div className="flex flex-col items-center text-center group">
                    <div className="w-16 h-16 border border-white/10 bg-forge-black flex items-center justify-center font-display text-2xl text-amber-fire/40 group-hover:text-amber-fire group-hover:border-amber-fire/30 transition-all mb-8 relative">
                      {i + 1}
                      <div className="absolute -inset-2 border border-amber-fire/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <span className="font-mono text-[10px] text-amber-fire tracking-[0.3em] mb-3 uppercase">{proc.step}</span>
                    <h4 className="text-xl text-white-pure mb-4 uppercase tracking-tight">{proc.title}</h4>
                    <p className="font-mono text-[9px] text-white/30 uppercase tracking-widest leading-relaxed">
                      {proc.desc}
                    </p>
                  </div>
                </SlideIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY GLOBAL BRANDS CHOOSE US */}
      <section className="bg-steel-dark/30 py-40 border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-20">
            <SlideIn from="left">
              <div>
                <h2 className="text-5xl md:text-7xl mb-8 uppercase font-display leading-tight">YOUR RELIABLE <span className="text-white-pure">MANUFACTURING PARTNER.</span></h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    "Direct factory pricing",
                    "Consistent production quality",
                    "Flexible MOQ options",
                    "Strong OEM development support",
                    "Export experience (USA/Europe)",
                    "Fast communication & sampling"
                  ].map((why, i) => (
                    <div key={i} className="p-8 border border-white/5 bg-forge-black/40 hover:border-amber-fire/20 transition-all">
                      <span className="font-mono text-[10px] text-white/60 uppercase tracking-widest">{why}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SlideIn>
            <SlideIn from="right" delay={0.2}>
              <div className="relative p-16 pb-20 border border-amber-fire/10 bg-amber-fire/5 backdrop-blur-sm overflow-hidden h-full flex flex-col justify-between">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <Globe size={200} />
                </div>
                <div>
                  <h3 className="text-3xl md:text-4xl font-display text-white-pure mb-8 uppercase tracking-tight">TRUSTED BY <br /><span className="text-amber-fire">INTERNATIONAL BUYERS.</span></h3>
                  <p className="text-steel-gray/60 mb-10 text-sm uppercase tracking-widest leading-relaxed">
                    We actively work with Tactical brands, EMS suppliers, Government contractors, and Law enforcement distributors worldwide.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {[
                      "ISO-compliant manufacturing processes",
                      "Global shipping & logistics support",
                      "NDA & IP protection guaranteed",
                      "Multi-language communication team",
                      "Regulatory compliance (CE/ANSI/NIJ)",
                      "Dedicated account managers for each client"
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3 group">
                        <ChevronRight size={14} className="text-amber-fire mt-0.5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                        <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest leading-relaxed group-hover:text-white/70 transition-colors">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-12 opacity-40">
                  <div className="h-1 w-24 bg-amber-fire" />
                  <div className="h-1 w-12 bg-white/20" />
                  <div className="h-1 w-6 bg-white/10" />
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* 9. CALL TO ACTION */}
      <section className="py-40 relative overflow-hidden text-center">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(255,115,0,0.1)_0%,transparent_70%)]" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <SlideIn from="bottom">
            <h2 className="text-5xl md:text-8xl font-display mb-8 uppercase tracking-tighter leading-[0.9]">
              START YOUR <span className="text-amber-fire">TACTICAL BRAND TODAY.</span>
            </h2>
            <p className="font-sans text-xl md:text-2xl text-steel-gray font-light mb-16 uppercase tracking-widest opacity-70">
              If you are planning to launch or expand your tactical product line — we are your manufacturing partner.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <Link to="/quote" className="btn-industrial px-12 py-5 w-full sm:w-auto">
                <span>REQUEST OEM QUOTE</span>
              </Link>
              <Link to="/contact" className="btn-outline px-12 py-5 w-full sm:w-auto">
                SEND PRODUCT IDEA
              </Link>
            </div>
            <div className="mt-20 pt-12 border-t border-white/5">
              <span className="font-mono text-xs text-white/20 tracking-widest uppercase">Direct Channel: mhatactical@gmail.com</span>
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};

const Home = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  return (
    <>
      <Hero isPakistan={isPakistan} />
      <StatsForge />
      <WhyChooseUs />
      <ServiceCards isPakistan={isPakistan} />
      {!isPakistan && <ProductTable />}
      {!isPakistan && <ViewCatalogue />}
      <StrategicCapabilities />
      <CoreTechnologies />
      <MaterialsTech />
      <Exhibitions />
      <ExhibitionShowcase />
      <Contact isPakistan={isPakistan} />
      <ImportantNotice />
    </>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <BrowserRouter>
      <AppContent isLoading={isLoading} setIsLoading={setIsLoading} />
    </BrowserRouter>
  );
}

function AppContent({ isLoading, setIsLoading }: { isLoading: boolean, setIsLoading: any }) {
  const location = useLocation();

  const [isPakistan, setIsPakistan] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const cached = sessionStorage.getItem('is_pakistan');
      if (cached !== null) {
        return cached === 'true';
      }
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (tz === 'Asia/Karachi') {
          return true;
        }
      } catch (_) { }
    }
    return false;
  });

  useEffect(() => {
    const detectLocation = async () => {
      if (sessionStorage.getItem('is_pakistan') !== null) return;

      const apis = [
        'https://freeipapi.com/api/json',
        'https://ipapi.co/json/',
        'https://ip-api.com/json/'
      ];

      for (const api of apis) {
        try {
          const res = await fetch(api);
          if (!res.ok) continue;
          const data = await res.json();
          let countryCode = '';
          if (api.includes('freeipapi')) {
            countryCode = data.countryCode;
          } else if (api.includes('ipapi.co')) {
            countryCode = data.country;
          } else if (api.includes('ip-api')) {
            countryCode = data.countryCode;
          }

          if (countryCode) {
            const isPk = countryCode.toUpperCase() === 'PK';
            setIsPakistan(isPk);
            sessionStorage.setItem('is_pakistan', isPk ? 'true' : 'false');
            break;
          }
        } catch (e) {
          console.warn(`Geo API ${api} failed:`, e);
        }
      }
    };

    detectLocation();
  }, []);



  useEffect(() => {
    if (!isLoading && location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [location, isLoading]);
  return (
    <>
      <div className="scanline" />
      <ScrollProgress />
      <RouteScrollReset />
      <BackToTop />
      <Navbar isPakistan={isPakistan} />
      <QuoteDrawer isPakistan={isPakistan} />
      <div className="overflow-x-hidden transform-gpu will-change-transform">
        <main>
          <Routes>
            <Route path="/" element={<Home isPakistan={isPakistan} />} />
            {isPakistan ? (
              <Route path="*" element={<Navigate to="/" replace />} />
            ) : (
              <>
                <Route path="/capabilities" element={<CapabilitiesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/oem" element={<OEMPage />} />
                <Route path="/ems" element={<OEMPage />} />
                <Route path="/process" element={<MaterialsPage />} />
                <Route path="/contact" element={<Contact isPakistan={isPakistan} />} />
                <Route path="/quote" element={<QuotePage />} />
              </>
            )}
          </Routes>
        </main>
        <Footer isPakistan={isPakistan} />
      </div>
      <AnimatePresence>
        {isLoading && <GearLoader key="loader" setIsLoading={setIsLoading} />}
      </AnimatePresence>
    </>
  );
}
