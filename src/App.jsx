import { useEffect, useRef, useState } from 'react'
import './App.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import GooeyNav from './components/GooeyNav'
import DotGrid from './components/DotGrid'
import Lanyard from './components/Lanyard'
import LogoLoop from './components/LogoLoop'
import ElectricLogo from './components/ElectricLogo'
import SpecularButton from './components/SpecularButton'
import StaggeredMenu from './components/StaggeredMenu'
import elecLogo from '../public/assets/elecLogo.png'
import FotoJojo from '../public/assets/FotoJojo.webp'
import LogoLanyard from '../public/assets/LogoLanyard.webp'
import porto1 from '../public/assets/porto1.webp'
import porto2 from '../public/assets/porto2.webp'
import porto3 from '../public/assets/porto3.webp'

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
  SiFigma,
  SiNpm,
} from 'react-icons/si'

import { Home, User, FolderGit2, Mail, Globe, Code2, Layers, Languages } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function DragBounds({
  children,
  className = '',
  maxUp = Infinity,
  maxDown = Infinity,
  maxLeft = Infinity,
  maxRight = Infinity,
  ...rest
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let start = null

    const onDown = (e) => { start = { x: e.clientX, y: e.clientY } }
    const onUp = () => { start = null }

    const onMove = (e) => {
      if (!e.isTrusted || !start || !e.buttons) return
      const dx = Math.min(maxRight, Math.max(-maxLeft, e.clientX - start.x))
      const dy = Math.min(maxDown, Math.max(-maxUp, e.clientY - start.y))
      const x = start.x + dx
      const y = start.y + dy
      if (x === e.clientX && y === e.clientY) return

      e.stopPropagation()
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
      )
    }

    el.addEventListener('pointerdown', onDown, true)
    el.addEventListener('pointermove', onMove, true)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      el.removeEventListener('pointerdown', onDown, true)
      el.removeEventListener('pointermove', onMove, true)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [maxUp, maxDown, maxLeft, maxRight])

  return <div ref={ref} className={className} {...rest}>{children}</div>
}

function useScrollSpy(ids) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.4
      let current = 0
      ids.forEach((id, i) => {
        const el = id ? document.getElementById(id) : null
        if (el && el.getBoundingClientRect().top <= line) current = i
      })
      setActive(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  return active
}

function useParallax() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-speed]'))
    let raf = 0

    const update = () => {
      els.forEach((el) => {
        const speed = parseFloat(el.dataset.speed) || 0
        const section = el.closest('section')
        const top = section.getBoundingClientRect().top
        el.style.transform = `translate3d(0, ${-top * speed}px, 0)`
      })
      raf = 0
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
}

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

const SECTION_IDS = ['hero', 'about', 'projects', 'contact']

const projects = [
  {
    id: '01',
    title: 'Kodein.id',
    category: 'Agency Web Platform',
    images:porto2,
    stack: ['React Js', 'Tailwind CSS', 'CSS', 'Vite'],
    descKey: 'descKodein',
    link: 'https://kodeinid.vercel.app/'
  },
  {
    id: '02',
    title: 'Destiny Whisperer',
    category: 'Consultation Profile',
    images:porto1,
    stack: ['React', 'Vite', 'Tailwind' ,'GSAP ScrollTrigger'],
    descKey: 'descDestiny',
    link: 'https://destiny-whisperer.vercel.app/'
  },
  {
    id: '03',
    title: 'Kayu Ardana',
    category: 'Corporate Showcase',
    images:porto3,
    stack: ['Tailwind CSS', 'JavaScript', 'GitHub Pages'],
    descKey: 'descKayu',
    link: 'https://kayuardana.vercel.app/'
  },
]

const translation = {
  id: {
    labelHome: 'Beranda',
    labelAbout: 'Tentang',
    labelProject: 'Proyek',
    labelContact: 'Kontak',
    portofolio: 'PORTOFOLIO',
    description: 'Membangun antarmuka web yang cepat, rapi, dan nyaman dipakai.',
    seeProject: 'Lihat Proyek',
    contactMe: 'Hubungi Saya',
    techStack: 'Teknologi yang saya pakai',
    about: 'Tentang',
    aboutMe: 'Tentang Saya',
    hello: 'Halo, Saya Jhonathan',
    aboutDes:
      'Saya seorang Frontend Developer yang fokus pada React dan Tailwind CSS. Saya suka mengubah desain menjadi website yang responsif, cepat, dan punya detail interaksi yang halus.',
    besideCode:
      'Di luar kode, saya terus belajar hal baru soal UI, animasi, dan performa web.',
    availability: 'Terbuka untuk proyek freelance',
    infoFocus: 'Fokus',
    infoFocusValue: 'React + Tailwind',
    infoService: 'Layanan',
    infoServiceValue: 'Landing page & company profile',
    infoLang: 'Bahasa',
    infoLangValue: 'Indonesia / English',
    descKodein: "Landing page dan paket layanan company profile dengan fokus tipografi editorial dan transisi presisi.",
    descDestiny: "Company profile multibahasa dengan animasi scroll halus dan tata letak terstruktur untuk layanan konsultasi.",
    descKayu: "Website profil perusahaan dengan grid bersih, kontras terjaga, dan performa ringan."
  },
  en: {
    labelHome: 'Home',
    labelAbout: 'About',
    labelProject: 'Project',
    labelContact: 'Contact',
    portofolio: 'PORTFOLIO',
    description: 'Building web interfaces that are fast, clean, and comfortable to use.',
    seeProject: 'See Projects',
    contactMe: 'Contact Me',
    techStack: 'Technologies I work with',
    about: 'About',
    aboutMe: 'About Me',
    hello: "Hello, I'm Jhonathan",
    aboutDes:
      "I'm a front-end developer specializing in React and Tailwind CSS. I enjoy turning designs into responsive, fast websites with refined interaction details.",
    besideCode:
      "Outside of code, I'm constantly learning new things about UI, animation, and web performance.",
    availability: 'Open for freelance projects',
    infoFocus: 'Focus',
    infoFocusValue: 'React + Tailwind',
    infoService: 'Services',
    infoServiceValue: 'Landing pages & company profiles',
    infoLang: 'Languages',
    infoLangValue: 'Indonesian / English',
    descKodein: 'Landing page and company profile service packages with a focus on editorial typography and precision transitions.',
    descDestiny: "Multilingual company profile with smooth scroll animation and structured layout for consulting services.",
    descKayu: "Company profile website with clean grid, maintained contrast, and light performance."
  },
}

const techLogos = [
  { node: <SiHtml5 />, title: 'HTML', href: 'https://developer.mozilla.org/docs/Web/HTML', hoverColor: '#e34f26' },
  { node: <SiCss />, title: 'CSS', href: 'https://developer.mozilla.org/docs/Web/CSS', hoverColor: '#663399' },
  { node: <SiJavascript />, title: 'JavaScript', href: 'https://developer.mozilla.org/docs/Web/JavaScript', hoverColor: '#f7df1e' },
  { node: <SiReact />, title: 'React', href: 'https://react.dev', hoverColor: '#61dafb' },
  { node: <SiTailwindcss />, title: 'Tailwind CSS', href: 'https://tailwindcss.com', hoverColor: '#38bdf8' },
  { node: <SiVite />, title: 'Vite', href: 'https://vite.dev', hoverColor: '#646cff' },
  { node: <SiGit />, title: 'Git', href: 'https://git-scm.com', hoverColor: '#f05032' },
  { node: <SiGithub />, title: 'GitHub', href: 'https://github.com', hoverColor: '#ffffff' },
  { node: <SiNpm />, title: 'npm', href: 'https://www.npmjs.com', hoverColor: '#cb3837' },
  { node: <SiFigma />, title: 'Figma', href: 'https://figma.com', hoverColor: '#f24e1e' },
  { node: <SiVercel />, title: 'Vercel', href: 'https://vercel.com', hoverColor: '#ffffff' },
]

const socialItems = [
  { label: 'Instagram', link: 'https://instagram.com/jhnthn14' },
  { label: 'GitHub', link: 'https://github.com/alvinojhonathan070-blip' },
]

function App() {
  const activeIndex = useScrollSpy(SECTION_IDS)
  const [lang, setLang] = useState('id')
  const t = translation[lang]
  const mainRef = useRef(null)

  const [lanyardCfg, setLanyardCfg] = useState({ size: 0.57, anchor: 'right', strap: 0.5 })

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      if (w < 768) setLanyardCfg({ size: 0.45, anchor: 'center', strap: 0.35 }) // HP
      else if (w < 1100) setLanyardCfg({ size: 0.42, anchor: 'center', strap: 0.5 }) // tablet
      else setLanyardCfg({ size: 0.57, anchor: 'right', strap: 0.5 }) // desktop
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const items = [
    { label: t.labelHome, href: '#hero', icon: <Home className='w-4 h-auto' /> },
    { label: t.labelAbout, href: '#about', icon: <User className='w-4 h-auto' /> },
    { label: t.labelProject, href: '#projects', icon: <FolderGit2 className='w-4 h-auto' /> },
    { label: t.labelContact, href: '#', icon: <Mail className='w-4 h-auto' /> },
  ]

  const menuItems = [
    { label: t.labelHome, ariaLabel: 'Go to home page', link: '/' },
    { label: t.labelAbout, ariaLabel: 'Learn about me', link: '/about' },
    { label: t.labelProject, ariaLabel: 'View projects', link: '/projects' },
    { label: t.labelContact, ariaLabel: 'Get in touch', link: '/contact' },
  ]

  const [logoRef, logoInView] = useInView(0.1)
  const [reduceMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useParallax()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
gsap.fromTo(
  '.projects-progress-bar',
  { scaleY: 0, transformOrigin: 'top center' },
  {
    scaleY: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: '#projects',
      start: 'top 65%',
      end: 'bottom 80%',
      scrub: 0.5,
    },
  }
)

gsap.from('.project-reveal-head', {
  y: 36,
  opacity: 0,
  duration: 0.75,
  stagger: 0.12,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '#projects',
    start: 'top 75%',
    once: true,
  },
})

gsap.utils.toArray('.project-step-card').forEach((card, idx) => {
  const accent = card.querySelector('.step-accent')
  const badge = card.querySelector('.step-index')
  const content = card.querySelectorAll('.step-content')
  const chips = card.querySelectorAll('.step-chip')

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: card,
      start: 'top 82%',
      end: 'top 45%',
      toggleActions: 'play none none reverse',
    },
  })

  tl.fromTo(
    card,
    {
      y: 70,
      scale: 0.94,
      rotateX: 8,
      opacity: 0.15,
      clipPath: 'inset(16% 0% 0% 0% round 28px)',
    },
    {
      y: 0,
      scale: 1,
      rotateX: 0,
      opacity: 1,
      clipPath: 'inset(0% 0% 0% 0% round 28px)',
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'clipPath,transform',
    }
  )
    .fromTo(
      accent,
      { scaleX: 0, transformOrigin: 'left center' },
      { scaleX: 1, duration: 0.45, ease: 'power2.out' },
      '-=0.55'
    )
    .fromTo(
      badge,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' },
      '-=0.45'
    )
    .fromTo(
      content,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' },
      '-=0.35'
    )
    .fromTo(
      chips,
      { scale: 0.85, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.35, stagger: 0.05, ease: 'back.out(1.6)' },
      '-=0.25'
    )
})
        const intro = gsap.timeline({ defaults: { ease: 'power4.out' } })
        intro
          .from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.8 })
          .from('.hero-line', { yPercent: 110, duration: 1.1, stagger: 0.12 }, '-=0.5')
          .from('.hero-desc', { y: 24, opacity: 0, duration: 0.8 }, '-=0.6')
          .from(
            '.hero-btn',
            { y: 24, opacity: 0, scale: 0.9, duration: 0.7, stagger: 0.12, clearProps: 'all' },
            '-=0.5'
          )

        gsap.from('.tech-label', {
          y: 16,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.tech-label', start: 'top 90%', once: true },
        })

        // About: muncul bertahap saat di-scroll
        const about = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: '#about', start: 'top 55%', once: true },
        })
        about
          .from('.about-label', { y: 20, opacity: 0, duration: 0.6 })
          .from('.about-title', { y: 40, opacity: 0, duration: 0.9 }, '-=0.3')
          .from('.about-text', { y: 30, opacity: 0, duration: 0.8, stagger: 0.15 }, '-=0.5')
          .from('.about-pill', { scale: 0.7, opacity: 0, duration: 0.7, ease: 'back.out(2)' }, '-=0.3')
          .from(
            '.about-card',
            { y: 50, opacity: 0, duration: 0.8, stagger: 0.12, clearProps: 'all' },
            '-=0.4'
          )
      })

      return () => mm.revert()
    },
    { scope: mainRef }
  )
  const isMobile = window.innerWidth >= 640
  const isTablet = window.innerWidth >= 768

  return (
    <>
      <header className='md:hidden fixed w-full top-0 z-50 flex h-auto items-center justify-between px-6 py-4 pointer-events-none'>
        <button
          type='button'
          onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
          aria-label='Ganti bahasa'
          className='fixed top-7.5 left-6 z-30 pointer-events-auto cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 bg-[#1C1C1C]/75 backdrop-blur-md text-md font-medium text-white transition hover:border-white/40 active:scale-95'
        >
          <Globe className='w-5 h-5 shrink-0' />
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
            theme='dark'
            size='md'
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

      <main ref={mainRef}>
        <section
          id='hero'
          className='relative w-full min-h-dvh overflow-hidden flex flex-col md:flex-row md:items-center bg-[#1C1C1C]'
        >
          <div className='absolute inset-0'>
            <DotGrid
              baseColor='#2c2836'
              activeColor='#b6f500'
              shape='circle'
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
              <p className='hero-eyebrow font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-white/50 mb-4 md:mb-6'>
                Frontend Developer
              </p>

              <h1 className='font-heading font-bold text-white leading-[0.95] tracking-tight text-5xl sm:text-6xl lg:text-7xl xl:text-8xl'>
                <span className='block overflow-hidden pb-[0.1em] mb-[-0.1em]'>
                  <span className='hero-line block'>Jhonathan</span>
                </span>
                <span className='block overflow-hidden pb-[0.1em] mb-[-0.1em]'>
                  <span className='hero-line block'>
                    Alvino<span className='text-[#B6F500]'>.</span>
                  </span>
                </span>
              </h1>

              <p className='hero-desc mt-6 md:mt-8 max-w-md text-base sm:text-lg text-white/60 leading-relaxed'>
                {t.description}
              </p>

              <div className='mt-8 md:mt-10 flex flex-wrap items-center gap-3 sm:gap-4'>
                <a href='#about' className='hero-btn'>
                  <SpecularButton
                    size={isTablet ? 'md' : 'lg'}
                    radius={40}
                    tint='#b6f500'
                    tintOpacity={0.04}
                    textColor='#f5f5f5'
                    lineColor='#b6f500'
                    baseColor='#b6f500'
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
                  href='#contact'
                  className='hero-btn inline-flex shrink-0 md:text-xs items-center justify-center self-center whitespace-nowrap px-7 py-3.5 sm:px-9 sm:py-3.5 rounded-full border font-bold font-body bg-white border-white/20 text-black hover:bg-[#b6f500] active:scale-95 duration-75 transition-all'
                >
                  {t.contactMe}
                </a>
              </div>
            </div>
          </div>

          <DragBounds
            data-speed='-0.3'
            className='relative left-[18%] -mt-10 h-[85vh] w-full z-10
                       md:absolute md:left-auto md:mt-0 md:top-0 md:right-[8%] md:h-full md:w-[40%]
                       lg:right-[5%] lg:w-1/2 touch-pan-y'
            maxUp={60}
            maxDown={50}
            maxLeft={80}
            maxRight={10}
          >
            <Lanyard
              frontImage={FotoJojo}
              backImage={LogoLanyard}
              imageFit='cover'
              cardColor='#ffffff'
              orientation='portrait'
              finish='matte'
              cornerRadius={0.3}
              size={lanyardCfg.size}
              anchor={lanyardCfg.anchor}
              strapLength={lanyardCfg.strap}
              strapColor='#000000'
              strapWidth={0.6}
              metal='graphite'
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
            <p className='tech-label font-mono text-sm uppercase tracking-[0.3em] py-5 text-white/50'>
              Tech Stack
            </p>
          </div>

          <div
            className='overflow-hidden w-full pb-6 text-white text-4xl md:text-5xl'
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            }}
          >
            <LogoLoop
              logos={techLogos}
              layout='line'
              bend={0.5}
              magnify={0}
              labels='hover'
              muted={0}
            />
          </div>
        </section>

        <section
          id='about'
          className='relative w-full min-h-dvh h-auto bg-[#232323] overflow-hidden flex items-center'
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
              data-speed='0.01'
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
              <p className='about-label text-sm uppercase tracking-[0.3em] text-white/50 mb-3'>
                {t.aboutMe}
              </p>
              <h2 className='about-title text-4xl md:text-5xl font-bold text-white mb-6'>
                {t.hello}
              </h2>
              <p className='about-text text-lg text-white/70 leading-relaxed mb-4'>{t.aboutDes}</p>
              <p className='about-text text-lg text-white/70 leading-relaxed mb-6'>{t.besideCode}</p>

              <div className='about-pill inline-flex items-center gap-3 rounded-full border border-[#b6f500]/30 bg-[#b6f500]/10 px-4 py-2 text-sm font-medium text-[#b6f500]'>
                <span className='relative flex h-2.5 w-2.5'>
                  <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b6f500] opacity-60' />
                  <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-[#b6f500]' />
                </span>
                {t.availability}
              </div>

              <div className='mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3'>
                {[
                  { icon: <Code2 className='w-5 h-5' />, label: t.infoFocus, value: t.infoFocusValue },
                  { icon: <Layers className='w-5 h-5' />, label: t.infoService, value: t.infoServiceValue },
                  { icon: <Languages className='w-5 h-5' />, label: t.infoLang, value: t.infoLangValue },
                ].map((item) => (
                  <div
                    key={item.label}
                    className='about-card group relative overflow-hidden rounded-2xl border border-white/10 bg-white/4 p-4 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#b6f500]/50 hover:bg-white/[0.07]'
                  >
                    <div
                      aria-hidden
                      className='pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-[#b6f500]/0 blur-2xl transition duration-300 group-hover:bg-[#b6f500]/25'
                    />
                    <div className='mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#b6f500]/10 text-[#b6f500] transition group-hover:bg-[#b6f500] group-hover:text-black'>
                      {item.icon}
                    </div>
                    <p className='font-mono text-[11px] uppercase tracking-[0.25em] text-white/40'>
                      {item.label}
                    </p>
                    <p className='mt-1 text-sm font-semibold leading-snug text-white'>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
        id='projects'
        className='relative w-full bg-[#181818] text-white py-24 md:py-32 lg:py-36 border-t border-white/10'
      >
        <div className='max-w-7xl mx-auto px-6 md:px-10 lg:px-12'>
          <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-14 md:mb-20 border-b border-white/10'>
            <div>
              <p className='project-reveal-head font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-[#b6f500] mb-3'>
                {t.labelProject}
              </p>
              <h2 className='project-reveal-head font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight'>
                {lang === 'id' ? 'Portofolio Terpilih' : 'Selected Portfolio'}
                <span className='text-[#b6f500]'>.</span>
              </h2>
            </div>

            <div className='project-reveal-head flex flex-col sm:flex-row sm:items-center gap-6 lg:max-w-xl'>
              <p className='text-white/60 text-sm sm:text-base leading-relaxed'>
                {lang === 'id'
                  ? 'Beberapa antarmuka web yang saya kerjakan dengan fokus pada struktur grid, responsivitas, dan detail gerak.'
                  : 'Selected web interfaces built with a focus on grid structure, responsiveness, and motion detail.'}
              </p>
              <div className='shrink-0 border-l border-white/15 pl-5 font-mono'>
                <span className='block text-2xl font-bold text-[#b6f500]'>
                  {String(projects.length).padStart(2, '0')}
                </span>
                <span className='text-[11px] uppercase tracking-[0.2em] text-white/45'>
                  {lang === 'id' ? 'Proyek' : 'Projects'}
                </span>
              </div>
            </div>
          </div>

          <div className='relative pl-7 md:pl-0'>
            <div
              aria-hidden
              className='md:hidden absolute left-1 top-2 bottom-2 w-0.5 bg-white/10 overflow-hidden'
            >
              <div className='projects-progress-bar w-full h-full bg-[#b6f500]' />
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-8 lg:gap-10'>
              {projects.map((item, idx) => (
                <article
                  key={item.id}
                  style={{ perspective: '1000px' }}
                  className={`project-step-card group relative flex flex-col justify-between rounded-[28px] border border-white/10 bg-[#232323]/90 p-6 sm:p-7 lg:p-8 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#b6f500]/50 ${
                    idx % 2 === 1 ? 'lg:translate-y-10' : ''
                  }`}
                >
                  <div
                    aria-hidden
                    className='step-accent absolute top-0 left-0 right-0 h-0.5 bg-[#b6f500]'
                  />

                  <div>
                    <div className='flex items-center justify-between gap-3 mb-3'>
                      <span className='step-index font-mono text-xs tracking-[0.25em] text-[#b6f500]'>
                        PROJECT {item.id}
                      </span>
                      <span className='step-content font-mono text-[11px] uppercase tracking-wider text-white/45'>
                        {item.category}
                      </span>
                    </div>

                    <div className='flex items-baseline justify-between gap-4'>
                      <h3 className='step-content font-heading text-2xl lg:text-3xl font-bold text-white'>
                        {item.title}
                      </h3>
                      {item.year && (
                        <span className='step-content font-mono text-xs text-white/40'>
                          {item.year}
                        </span>
                      )}
                    </div>

                    <div className='step-content mt-5 rounded-2xl overflow-hidden border border-white/10 bg-[#181818] aspect-16/10'>
                      <a
                        href={item.link || '#projects'}
                        target={item.link ? '_blank' : undefined}
                        rel={item.link ? 'noopener noreferrer' : undefined}
                        aria-label={item.title}
                        className='block w-full h-full'
                      >
                        <img
                          src={item.images}
                          alt={item.title}
                          loading='lazy'
                          className='w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]'
                        />
                      </a>
                    </div>

                    <p className='step-content mt-4 text-sm lg:text-[15px] text-white/70 leading-relaxed'>
                      {t[item.descKey]}
                    </p>
                  </div>

                  <div className='mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3'>
                    <div className='flex flex-wrap items-center gap-2'>
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className='step-chip rounded-full border border-white/15 bg-white/4 px-3 py-1 font-mono text-xs text-white/75'
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {item.link && (
                      <a
                        href={item.link}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='step-content shrink-0 font-mono text-xs uppercase tracking-wider text-[#b6f500] hover:underline'
                      >
                        {lang === 'id' ? 'Buka ↗' : 'Visit ↗'}
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      </main>
    </>
  )
}

export default App
