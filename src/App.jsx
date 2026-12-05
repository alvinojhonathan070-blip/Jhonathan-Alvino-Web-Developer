import { useEffect, useRef, useState } from 'react'
import './App.css'
import GooeyNav from './components/GooeyNav';
import DotGrid from './components/DotGrid';
import Lanyard from './components/Lanyard';
import LogoLoop from './components/LogoLoop';
import ElectricLogo from './components/ElectricLogo';
import SpecularButton from './components/SpecularButton';
import elecLogo from '../public/assets/elecLogo.png';
import StaggeredMenu from './components/StaggeredMenu';
import porto1 from '../public/assets/porto1.webp'
import porto2 from '../public/assets/porto2.webp'
import porto3 from '../public/assets/porto3.webp'
import porto4 from '../public/assets/porto4.webp'

import {
  SiReact,
  SiTailwindcss,
  SiGithub,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiVercel,
  SiVite,
  SiGit,
  SiNodedotjs,
  SiFigma,
  SiNpm,
} from 'react-icons/si'

import FotoJojo from '../public/assets/FotoJojo.webp'
import LogoLanyard from '../public/assets/LogoLanyard.webp'
import { Home, User, FolderGit2, Mail, Globe } from 'lucide-react';

function DragBounds({
  children,
  className = '',
  maxUp = Infinity,
  maxDown = Infinity,
  maxLeft = Infinity,
  maxRight = Infinity,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let start = null;

    const onDown = (e) => { start = { x: e.clientX, y: e.clientY }; };
    const onUp = () => { start = null; };

    const onMove = (e) => {
      if (!e.isTrusted || !start || !e.buttons) return;
      const dx = Math.min(maxRight, Math.max(-maxLeft, e.clientX - start.x));
      const dy = Math.min(maxDown, Math.max(-maxUp, e.clientY - start.y));
      const x = start.x + dx;
      const y = start.y + dy;
      if (x === e.clientX && y === e.clientY) return;

      e.stopPropagation();
      e.target.dispatchEvent(
        new PointerEvent('pointermove', {
          bubbles: true,
          cancelable: true,
          clientX: x,
          clientY: y,
          buttons: e.buttons,
          pointerId: e.pointerId,
          pointerType: e.pointerType,
          isPrimary: e.isPrimary,
        })
      );
    };

    el.addEventListener('pointerdown', onDown, true);
    el.addEventListener('pointermove', onMove, true);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      el.removeEventListener('pointerdown', onDown, true);
      el.removeEventListener('pointermove', onMove, true);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [maxUp, maxDown, maxLeft, maxRight]);

  return <div ref={ref} className={className}>{children}</div>;
}

function useScrollSpy(ids) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      let current = 0;
      ids.forEach((id, i) => {
        const el = id ? document.getElementById(id) : null;
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);

  return active;
}

const SECTION_IDS = ['hero', 'about', null, null];

function useParallax() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-speed]'));
    let raf = 0;

    const update = () => {
      els.forEach((el) => {
        const speed = parseFloat(el.dataset.speed) || 0;
        const section = el.closest('section');
        const top = section.getBoundingClientRect().top;
        el.style.transform = `translate3d(0, ${-top * speed}px, 0)`;
      });
      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
}

const translation = {
  id: {
  labelHome: "Beranda",
  labelAbout: "Tentang",
  labelProject: "Proyek",
  labelContact: "Kontak",
  portofolio: "PORTOFOLIO",
  description: "Membangun antarmuka web yang cepat, rapi, dan nyaman dipakai.",
  seeProject: "Lihat Proyek",
  contactMe: "Hubungi Saya",
  about: "Tentang",
  aboutMe: "Tentang Saya",
  hello: "Halo, Saya Jhonathan",
  aboutDes: "Saya seorang Frontend Developer yang fokus pada React dan Tailwind CSS. Saya suka mengubah desain menjadi website yang responsif, cepat, dan punya detail interaksi yang halus.",
  besideCode: "Di luar kode, saya terus belajar hal baru soal UI, animasi, dan performa web."
  },
  en: {
  labelHome: "Home",
  labelAbout: "About",
  labelProject: "Project",
  labelContact: "Contact",
  portofolio: "PORTFOLIO",
  description: "Building web interfaces that are fast, clean, and comfortable to use.",
  seeProject: "See Projects",
  contactMe: "Contact Me",
  about: "About",
  aboutMe: "About Me",
  hello: "Hello, i'm Jhonathan",
  aboutDes: "I'm a front-end developer specializing in React and Tailwind CSS. I enjoy transforming designs into responsive, fast, and interactive websites. I love fine-tuning interactive details.",
  besideCode: "Outside of code, I'm constantly learning new things about UI, animation, and web performance."
  }
}

const techLogos = [
  { node: <SiHtml5 />, title: "HTML", href: "https://developer.mozilla.org/docs/Web/HTML", hoverColor: "#e34f26" },
  { node: <SiCss />, title: "CSS", href: "https://developer.mozilla.org/docs/Web/CSS", hoverColor: "#663399" },
  { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/docs/Web/JavaScript", hoverColor: "#f7df1e" },
  { node: <SiReact />, title: "React", href: "https://react.dev", hoverColor: "#61dafb" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com", hoverColor: "#38bdf8" },
  { node: <SiVite />, title: "Vite", href: "https://vite.dev", hoverColor: "#646cff" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com", hoverColor: "#f05032" },
  { node: <SiGithub />, title: "GitHub", href: "https://github.com", hoverColor: "#ffffff" },
  { node: <SiNpm />, title: "npm", href: "https://www.npmjs.com", hoverColor: "#cb3837" },
  { node: <SiFigma />, title: "Figma", href: "https://figma.com", hoverColor: "#f24e1e" },
  { node: <SiVercel />, title: "Vercel", href: "https://vercel.com", hoverColor: "#ffffff" },
]

function useInView(threshold = 0.1) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return [ref, inView]
}

function App() {
  const activeIndex = useScrollSpy(SECTION_IDS);
  const [lang, setLang] = useState("id")
  const t = translation[lang]

  const [lanyardCfg, setLanyardCfg] = useState({ size: 0.57, anchor: 'right', strap: 0.5 })

useEffect(() => {
  const update = () => {
    const w = window.innerWidth
    if (w < 768) setLanyardCfg({ size: 0.45, anchor: 'center', strap: 0.35 })       // HP
    else if (w < 1100) setLanyardCfg({ size: 0.42, anchor: 'center', strap: 0.5 })  // tablet
    else setLanyardCfg({ size: 0.57, anchor: 'right', strap: 0.5 })                 // desktop
  }
  update()
  window.addEventListener('resize', update)
  return () => window.removeEventListener('resize', update)
}, [])

  const items = [
  { label: t.labelHome, href: '#hero', icon: <Home className='w-4 h-auto'/>},
  { label: t.labelAbout, href: '#about', icon: <User className='w-4 h-auto'/>},
  { label: t.labelProject, href: '#', icon: <FolderGit2 className='w-4 h-auto'/>},
  { label: t.labelContact, href: '#', icon: <Mail className='w-4 h-auto'/>}
];

const [logoRef, logoInView] = useInView(0.1)
const [reduceMotion] = useState(
  () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
)

const menuItems = [
  { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
  { label: 'About', ariaLabel: 'Learn about us', link: '/about' },
  { label: 'Services', ariaLabel: 'View our services', link: '/services' },
  { label: 'Contact', ariaLabel: 'Get in touch', link: '/contact' }
];

const socialItems = [
  { label: 'Twitter', link: 'https://twitter.com' },
  { label: 'GitHub', link: 'https://github.com' },
  { label: 'LinkedIn', link: 'https://linkedin.com' }
];

  useParallax();
  return (
    <>
  <header className='md:hidden fixed w-full top-0 z-50 flex h-auto items-center justify-between px-6 py-4 pointer-events-none'>
  <button
  type='button'
  onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
  aria-label='Ganti bahasa'
  className='fixed top-7.5 left-6 z-50 pointer-events-auto cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 bg-[#1C1C1C]/75 backdrop-blur-md text-xs font-medium text-white transition hover:border-white/40 active:scale-95'
>
  <Globe className='w-3.5 h-3.5 shrink-0' />
  <span>{lang.toUpperCase()}</span>
</button>

  <StaggeredMenu
    isFixed
    position='right'
    items={menuItems}
    socialItems={socialItems}
    displaySocials
    displayItemNumbering
    menuButtonColor='#b6f500'
    openMenuButtonColor='#b6f500'
    changeMenuColorOnOpen
    colors={['#2c2836', '#b6f500']}
    accentColor='#b6f500'
  />
</header>
      <header className='hidden fixed top-[3%] left-0 w-full md:flex justify-center z-20'>
        <nav>
          <GooeyNav
  items={items}
  activeIndex={activeIndex}
  theme="dark"
  size="md"
  frame
  particleCount={10}
  spread={42}
  animationTime={500}
  timeVariance={50}
  gooeyness={0.15}
  wobble={0.4}
  hoverEffect
          />
    <button
    type='button'
    onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
    aria-label='Ganti bahasa'
    className='cursor-pointer absolute right-6 md:right-12 top-1/2 -translate-y-1/2 flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-[#1C1C1C]/60 backdrop-blur text-sm font-medium text-white hover:border-white/60 transition-colors'
  >
    <Globe className='w-4 h-auto' />
    <span>{lang.toUpperCase()}</span>
  </button>
        </nav>
      </header>

      <main>
      <section
  id='hero'
  className='relative w-full min-h-dvh overflow-hidden flex flex-col md:flex-row md:items-center bg-[#1C1C1C]'
>
  <div className='absolute inset-0'>
    <DotGrid
      baseColor="#2c2836"
      activeColor="#b6f500"
      shape="circle"
      dotSize={3}
      gap={28}
      proximity={200}
      strength={0}
      bounce={0.5}
      tension={0.25}
      returnDuration={1.05}
      shockRadius={100}
      shockStrength={3}
      swell={0.5}
      stretch={0.1}
      glow={0.3}
      fade={0}
      intro={true}
    />
  </div>

  <div
    aria-hidden
    className='absolute inset-0 pointer-events-none'
    style={{
      background:
        'radial-gradient(ellipse at 30% 50%, transparent 0%, rgba(28,28,28,0.85) 100%)',
    }}
  />

  <div
    data-speed='0.5'
    aria-hidden
    className='absolute left-0 bottom-[8%] w-full will-change-transform pointer-events-none select-none'
  >
    <span
      className='block px-6 md:px-12 text-[18vw] font-heading font-bold leading-[0.8] text-transparent whitespace-nowrap'
      style={{ WebkitTextStroke: '1px rgba(255,255,255,0.07)' }}
    >
      {t.portofolio}
    </span>
  </div>

  <div className='relative z-40 w-full md:w-[55%] lg:w-1/2 px-6 md:pl-12 lg:pl-20 md:pr-4 pt-28 pb-6 md:py-0'>
    <div data-speed='-0.3' className='will-change-transform max-w-3xl'>
      <p className='font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-white/50 mb-4 md:mb-6'>
        Frontend Developer
      </p>

      <h1 className='font-heading font-bold text-white leading-[0.95] tracking-tight text-5xl sm:text-6xl lg:text-7xl xl:text-8xl'>
        Jhonathan
        <br />
        Alvino<span className='text-[#B6F500]'>.</span>
      </h1>

      <p className='mt-6 md:mt-8 max-w-md text-base sm:text-lg text-white/60 leading-relaxed'>
        {t.description}
      </p>

      <div className='mt-8 md:mt-10 flex flex-wrap items-center gap-3 sm:gap-4'>
        <a href='#about'>
          <SpecularButton
            size="lg"
            radius={40}
            tint="#b6f500"
            tintOpacity={0.04}
            textColor="#f5f5f5"
            lineColor="#b6f500"
            baseColor="#b6f500"
            intensity={1.45}
            idleIntensity={0.35}
            shineSize={14}
            shineFade={55}
            thickness={1.5}
            glow={1.4}
            followMouse
            proximity={250}
          >
            {t.seeProject}
          </SpecularButton>
        </a>
        <a
          href='#'
          className='inline-flex shrink-0 items-center justify-center self-center whitespace-nowrap px-7 py-3 sm:px-9 sm:py-4 rounded-full border font-bold font-body bg-white border-white/20 text-black hover:bg-[#b6f500] transition-colors'
        >
          {t.contactMe}
        </a>
      </div>
    </div>
  </div>

  <DragBounds
  className='relative -mt-10 h-[85vh] w-full translate-x-[18%] z-10
             md:absolute md:mt-0 md:top-0 md:right-[8%] md:h-full md:w-[40%] md:translate-x-0
             lg:right-[5%] lg:w-1/2 touch-pan-y'
  maxUp={60}
  maxDown={50}
  maxLeft={95}
  maxRight={25}
>
  <Lanyard
    frontImage={FotoJojo}
    backImage={LogoLanyard}
    imageFit="cover"
    cardColor="#ffffff"
    orientation="portrait"
    finish="matte"
    cornerRadius={0.3}
    size={lanyardCfg.size}
    anchor={lanyardCfg.anchor}
    strapLength={lanyardCfg.strap}
    strapColor="#000000"
    trapWidth={0.6}
    metal="graphite"
    gravity={0.35}
    damping={0.5}
    elasticity={0.5}
    breeze={0.5}
    interactive
    intro
  />
</DragBounds>
</section>

<section
  aria-label={t.techStack}
  className='relative z-10 flex justify-center flex-col w-full bg-[#232323] border-y border-white/10'
>
  <div className='max-w-6xl mx-auto px-6 md:px-12'>
    <p className='font-mono text-sm uppercase tracking-[0.3em] py-5 text-white/50'>
      Tech Stack
    </p>
  </div>

  <div
    className='overflow-hidden w-full pb-6 text-white text-4xl md:text-5xl'
    style={{
      maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
      WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
    }}
  >
    <LogoLoop
      logos={techLogos}
      layout="line"
      bend={0.5}
      magnify={0}
      labels="hover"
      muted={0}
    />
  </div>
</section>

<section
  id='about'
  className='relative w-full min-h-dvh bg-[#232323] overflow-hidden flex items-center'
>
  <h2
    data-speed='0.35'
    aria-hidden='true'
    className='absolute top-16 left-6 text-[20vw] font-extrabold leading-none text-transparent select-none pointer-events-none will-change-transform'
    style={{ WebkitTextStroke: '2px rgba(182, 245, 0, 0.1)' }}
  >
    {t.about}
  </h2>

  <div
    data-speed='-0.35'
    aria-hidden='true'
    className='hidden md:block absolute bottom-16 left-10 will-change-transform'
  >
    <div className='w-32 h-32 rounded-3xl border-2 border-white/30 rotate-12' />
  </div>

  <div className='relative z-10 w-full max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-10 md:gap-16 items-center'>
    <div
      ref={logoRef}
      data-speed='0.4'
      role='img'
      aria-label='Logo JA'
      className='relative w-full md:w-[115%] h-[40vh] md:h-[65vh]'
    >
      {logoInView && !reduceMotion && (
        <ElectricLogo
          src={elecLogo}
          color='#c2fff1'
          glowColor='#b6f500'
          scale={0.55}
          strands={6}
          bend={0.3}
          crackle={1.9}
          arcs={2}
          speed={2.5}
          interactive
          intensity={1.2}
          glow={0.25}
          thickness={0.5}
          flicker={1}
          fill={10}
          cursorRadius={300}
        />
      )}
      {reduceMotion && (
        <img src={elecLogo} alt='' className='w-full h-full object-contain' />
      )}
    </div>

    <div data-speed='-0.4' className='max-w-xl will-change-transform'>
      <p className='text-sm uppercase tracking-[0.3em] text-white/50 mb-3'>
        {t.aboutMe}
      </p>
      <h2 className='text-4xl md:text-5xl font-bold text-white mb-6'>
        {t.hello}
      </h2>
      <p className='text-lg text-white/70 leading-relaxed mb-4'>{t.aboutDes}</p>
      <p className='text-lg text-white/70 leading-relaxed mb-8'>{t.besideCode}</p>

      <div className='flex flex-wrap items-center gap-3'>
        <a
          href='#contact'
          className='rounded-full bg-[#b6f500] px-6 py-3 font-semibold text-black transition hover:brightness-110'
        >
          {t.contactMe}
        </a>
        <a
          href='https://instagram.com/jhnthn14'
          target='_blank'
          rel='noopener noreferrer'
          className='px-3 py-3 text-white/60 transition hover:text-[#b6f500]'
        >
          Instagram
        </a>
      </div>
    </div>
  </div>
</section>
        
      </main>
    </>
  )
}

export default App    