import {
  lazy,
  memo,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import './App.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import GooeyNav from './components/GooeyNav'
import DotGrid from './components/DotGrid'
import LogoLoop from './components/LogoLoop'
import SpecularButton from './components/SpecularButton'
import StaggeredMenu from './components/StaggeredMenu'

const loadLanyard = () => import('./components/Lanyard')
const loadElectricLogo = () => import('./components/ElectricLogo')
const Lanyard = lazy(loadLanyard)
const ElectricLogo = lazy(loadElectricLogo)

import elecLogo from './assets/elecLogo.png'
import FotoJojo from './assets/FotoJojo.webp'
import LogoLanyard from './assets/LogoLanyard.webp'
import porto1 from './assets/porto1.webp'
import porto2 from './assets/porto2.webp'
import porto3 from './assets/porto3.webp'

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
  SiInstagram,
} from 'react-icons/si'

import {
  Home,
  User,
  FolderGit2,
  Mail,
  Globe,
  Code2,
  Layers,
  Languages,
  Send,
  ArrowUpRight,
  ArrowUp,
  Check,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

ScrollTrigger.config({ ignoreMobileResize: true })
const CONTACT_EMAIL = 'alvinojhonathan070@gmail.com'

const FORM_ENDPOINT = ''

const SECTION_IDS = ['hero', 'about', 'projects', 'contact']

const LOW_END =
  typeof navigator !== 'undefined' &&
  ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory ?? 8) <= 4)

if (typeof window !== 'undefined') {
  window.addEventListener('load', () => setTimeout(loadLanyard, 500), { once: true })

  for (const src of [FotoJojo, LogoLanyard]) {
    const img = new Image()
    img.src = src
    img.decode?.().catch(() => {})
  }
}

const projects = [
  {
    id: '01',
    title: 'Kodein.id',
    category: 'Agency Web Platform',
    image: porto2,
    stack: ['React Js', 'Tailwind CSS', 'CSS', 'Vite'],
    descKey: 'descKodein',
    link: 'https://kodeinid.vercel.app/',
  },
  {
    id: '02',
    title: 'Destiny Whisperer',
    category: 'Consultation Profile',
    image: porto1,
    stack: ['React', 'Vite', 'Tailwind', 'GSAP ScrollTrigger'],
    descKey: 'descDestiny',
    link: 'https://destiny-whisperer.vercel.app/',
  },
  {
    id: '03',
    title: 'Kayu Ardana',
    category: 'Corporate Showcase',
    image: porto3,
    stack: ['Tailwind CSS', 'JavaScript', 'GitHub Pages'],
    descKey: 'descKayu',
    link: 'https://kayuardana.vercel.app/',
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
    projectsTitle: 'Portofolio Terpilih',
    projectsDesc:
      'Beberapa antarmuka web yang saya kerjakan dengan fokus pada struktur grid, responsivitas, dan detail gerak.',
    projectsCount: 'Proyek',
    visit: 'Buka ↗',
    descKodein:
      'Landing page dan paket layanan company profile dengan fokus tipografi editorial dan transisi presisi.',
    descDestiny:
      'Company profile multibahasa dengan animasi scroll halus dan tata letak terstruktur untuk layanan konsultasi.',
    descKayu: 'Website profil perusahaan dengan grid bersih, kontras terjaga, dan performa ringan.',

    contactTitle: 'Punya proyek? Ayo ngobrol.',
    contactDesc:
      'Ceritakan kebutuhan website kamu: landing page, company profile, atau yang lain. Saya biasanya membalas dalam satu hari.',
    contactVia: 'Atau hubungi langsung',
    formTitle: 'Kirim pesan',
    formName: 'Nama',
    formNamePh: 'Nama kamu',
    formEmail: 'Email',
    formEmailPh: 'nama@email.com',
    formMessage: 'Pesan',
    formMessagePh: 'Ceritakan singkat tentang proyekmu...',
    formSend: 'Kirim Pesan',
    formSending: 'Mengirim...',
    formSuccess: 'Terima kasih! Pesanmu sudah terkirim.',
    formSuccessMail: 'Aplikasi email kamu akan terbuka dengan pesan yang sudah terisi.',
    formError: 'Gagal mengirim. Coba lagi atau hubungi lewat Instagram.',
    formReply: 'Dibalas dalam ±1 hari kerja',
    mailSubject: 'Pesan dari',
    footerTagline: 'Frontend Developer yang membangun antarmuka web cepat, rapi, dan nyaman dipakai.',
    footerRights: 'Seluruh hak cipta dilindungi.',
    backToTop: 'Kembali ke atas',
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
    projectsTitle: 'Selected Portfolio',
    projectsDesc:
      'Selected web interfaces built with a focus on grid structure, responsiveness, and motion detail.',
    projectsCount: 'Projects',
    visit: 'Visit ↗',
    descKodein:
      'Landing page and company profile service packages with a focus on editorial typography and precision transitions.',
    descDestiny:
      'Multilingual company profile with smooth scroll animation and structured layout for consulting services.',
    descKayu: 'Company profile website with clean grid, maintained contrast, and light performance.',

    contactTitle: "Got a project? Let's talk.",
    contactDesc:
      'Tell me what you need: a landing page, a company profile, or something else. I usually reply within a day.',
    contactVia: 'Or reach me directly',
    formTitle: 'Send a message',
    formName: 'Name',
    formNamePh: 'Your name',
    formEmail: 'Email',
    formEmailPh: 'name@email.com',
    formMessage: 'Message',
    formMessagePh: 'Tell me a bit about your project...',
    formSend: 'Send Message',
    formSending: 'Sending...',
    formSuccess: 'Thank you! Your message has been sent.',
    formSuccessMail: 'Your email app will open with the message pre-filled.',
    formError: 'Something went wrong. Try again or reach me on Instagram.',
    formReply: 'Replies within ~1 business day',
    mailSubject: 'Message from',
    footerTagline: 'Front-end developer building web interfaces that are fast, clean, and comfortable to use.',
    footerRights: 'All rights reserved.',
    backToTop: 'Back to top',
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

const contactLinks = [
  {
    key: 'instagram',
    icon: <SiInstagram className='w-5 h-5' />,
    label: 'Instagram',
    value: '@jhnthn14',
    href: 'https://instagram.com/jhnthn14',
  },
  {
    key: 'github',
    icon: <SiGithub className='w-5 h-5' />,
    label: 'GitHub',
    value: 'alvinojhonathan070-blip',
    href: 'https://github.com/alvinojhonathan070-blip',
  },
  {
    key: 'email',
    icon: <Mail className='w-5 h-5' />,
    label: 'Email',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
]

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatches(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])

  return matches
}

function useScrollSpy(ids) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(ids.indexOf(entry.target.id))
        })
      },
      { rootMargin: '-40% 0px -59% 0px', threshold: 0 }
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])

  return active
}

function whenReady(cb, delay = 0) {
  let timer = 0
  let idle = 0
  let cancelled = false

  const run = () => {
    timer = setTimeout(() => {
      if ('requestIdleCallback' in window) {
        idle = requestIdleCallback(() => !cancelled && cb(), { timeout: 1500 })
      } else {
        cb()
      }
    }, delay)
  }

  if (document.readyState === 'complete') run()
  else window.addEventListener('load', run, { once: true })

  return () => {
    cancelled = true
    clearTimeout(timer)
    if (idle) cancelIdleCallback(idle)
    window.removeEventListener('load', run)
  }
}

function useDeferredMM(scope, setup, delay = 400) {
  useGSAP(
    (_ctx, contextSafe) => {
      let mm
      const cancel = whenReady(
        contextSafe(() => {
          mm = gsap.matchMedia(scope.current)
          setup(mm)
        }),
        delay
      )
      return () => {
        cancel()
        if (mm) mm.revert()
      }
    },
    { scope }
  )
}

function useParallax(scope) {
  useDeferredMM(
    scope,
    (mm) => {
      if (LOW_END) return
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('[data-speed]').forEach((el) => {
          const speed = parseFloat(el.dataset.speed) || 0
          const section = el.closest('section')
          if (!section || !speed) return
          const isHero = section.id === 'hero'

          gsap.fromTo(
            el,
            { y: () => (isHero ? 0 : -window.innerHeight * speed) },
            {
              y: () => section.offsetHeight * speed,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: section,
                start: isHero ? 'top top' : 'top bottom',
                end: 'bottom top',
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          )
        })
      })
    },
    400
  )
}

function Visible({
  children,
  className = '',
  rootMargin = '200px',
  mountDelay = 0,
  idle: useIdle = true,
  unmountDelay = 0,
  fallback = null,
  ...rest
}) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let timer = 0
    let idle = 0
    const clear = () => {
      clearTimeout(timer)
      if (idle) cancelIdleCallback(idle)
      idle = 0
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        clear()
        if (entry.isIntersecting) {
          timer = setTimeout(() => {
            if (useIdle && 'requestIdleCallback' in window) {
              idle = requestIdleCallback(() => setOn(true), { timeout: 800 })
            } else {
              setOn(true)
            }
          }, mountDelay)
        } else {
          timer = setTimeout(() => setOn(false), unmountDelay)
        }
      },
      { rootMargin }
    )
    io.observe(el)
    return () => {
      clear()
      io.disconnect()
    }
  }, [rootMargin, mountDelay, unmountDelay, useIdle])

  return (
    <div ref={ref} className={className} {...rest}>
      {on && <Suspense fallback={fallback}>{children}</Suspense>}
    </div>
  )
}

const DragBounds = memo(function DragBounds({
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

    const onDown = (e) => {
      start = { x: e.clientX, y: e.clientY }
    }
    const onUp = () => {
      start = null
    }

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

  return (
    <div ref={ref} className={className} {...rest}>
      {children}
    </div>
  )
})

const Header = memo(function Header({ lang, onToggleLang, t }) {
  const activeIndex = useScrollSpy(SECTION_IDS)

  const items = useMemo(
    () => [
      { label: t.labelHome, href: '#hero', icon: <Home className='w-4 h-auto' /> },
      { label: t.labelAbout, href: '#about', icon: <User className='w-4 h-auto' /> },
      { label: t.labelProject, href: '#projects', icon: <FolderGit2 className='w-4 h-auto' /> },
      { label: t.labelContact, href: '#contact', icon: <Mail className='w-4 h-auto' /> },
    ],
    [t]
  )

  const menuItems = useMemo(
    () => [
      { label: t.labelHome, ariaLabel: 'Go to home', link: '#hero' },
      { label: t.labelAbout, ariaLabel: 'Learn about me', link: '#about' },
      { label: t.labelProject, ariaLabel: 'View projects', link: '#projects' },
      { label: t.labelContact, ariaLabel: 'Get in touch', link: '#contact' },
    ],
    [t]
  )

  return (
    <>
      <header className='md:hidden fixed w-full top-0 z-50 flex h-auto items-center justify-between px-6 py-4 pointer-events-none'>
        <button
          type='button'
          onClick={onToggleLang}
          aria-label='Ganti bahasa'
          className='fixed top-7.5 left-6 z-30 pointer-events-auto cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 bg-[#1C1C1C]/90 text-md font-medium text-white transition-colors hover:border-white/40 active:scale-95'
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
            onClick={onToggleLang}
            aria-label='Ganti bahasa'
            className='cursor-pointer absolute right-6 md:right-12 top-1/2 -translate-y-1/2 flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-[#1C1C1C]/90 text-sm font-medium text-white hover:border-white/60 transition-colors'
          >
            <Globe className='w-4 h-auto' />
            <span>{lang.toUpperCase()}</span>
          </button>
        </nav>
      </header>
    </>
  )
})

const Hero = memo(function Hero({ t }) {
  const ref = useRef(null)
  const isTablet = useMediaQuery('(min-width: 768px)')
  const isDesktop = useMediaQuery('(min-width: 1100px)')

  const lanyardCfg = useMemo(() => {
    if (!isTablet) return { size: 0.45, anchor: 'center', strap: 0.35 } // HP
    if (!isDesktop) return { size: 0.42, anchor: 'center', strap: 0.5 } // tablet
    return { size: 0.57, anchor: 'right', strap: 0.5 } // desktop
  }, [isTablet, isDesktop])

  useParallax(ref)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ defaults: { ease: 'power4.out' } })
          .from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.8 })
          .from('.hero-line', { yPercent: 110, duration: 1.1, stagger: 0.12 }, '-=0.5')
          .from('.hero-desc', { y: 24, opacity: 0, duration: 0.8 }, '-=0.6')
          .from(
            '.hero-btn',
            { y: 24, opacity: 0, duration: 0.7, stagger: 0.12, clearProps: 'all' },
            '-=0.5'
          )
      })
      return () => mm.revert()
    },
    { scope: ref }
  )

  return (
    <section
      ref={ref}
      id='hero'
      className='relative w-full min-h-dvh overflow-hidden flex flex-col md:flex-row md:items-center bg-[#1C1C1C]'
    >
      <Visible className='absolute inset-0' rootMargin='200px' mountDelay={1200} unmountDelay={4000}>
        <DotGrid
          gap={LOW_END ? 48 : isTablet ? 34 : 28}
          baseColor='#2c2836'
          activeColor='#b6f500'
          shape='circle'
          dotSize={3}
          proximity={200}
          strength={0}
          bounce={0.5}
          tension={0.25}
          returnDuration={1.05}
          shockRadius={100}
          shockStrength={3}
          swell={0.5}
          stretch={0.1}
          glow={0}
          fade={0}
          intro
        />
      </Visible>

      <div
        aria-hidden
        className='absolute inset-0 pointer-events-none'
        style={{
          background: 'radial-gradient(ellipse at 30% 50%, transparent 0%, rgba(28,28,28,0.85) 100%)',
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
            <a href='#projects' className='hero-btn'>
              <SpecularButton
                size={isTablet ? 'lg' : 'md'}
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
                glow={0.8}
                followMouse={isDesktop && !LOW_END}
                proximity={250}
              >
                {t.seeProject}
              </SpecularButton>
            </a>
            <a
              href='#contact'
              className='hero-btn inline-flex shrink-0 items-center justify-center self-center whitespace-nowrap rounded-full border border-white/20 bg-white font-body font-semibold text-black transition-colors duration-150 hover:bg-[#b6f500] active:scale-95 h-14 px-9 text-base md:h-12 md:px-8 md:text-sm'
            >
              {t.contactMe}
            </a>
          </div>
        </div>
      </div>

      <DragBounds
        className='relative left-[18%] -mt-10 h-[85vh] w-full z-10
                   md:absolute md:left-auto md:mt-0 md:top-0 md:right-[8%] md:h-full md:w-[40%]
                   lg:right-[5%] lg:w-1/2 touch-pan-y'
        maxUp={60}
        maxDown={50}
        maxLeft={80}
        maxRight={10}
      >
        <Visible className='w-full h-full' rootMargin='200px' mountDelay={300} unmountDelay={4000} idle={false}>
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
        </Visible>
      </DragBounds>
    </section>
  )
})

const TechStrip = memo(function TechStrip({ t }) {
  const ref = useRef(null)

  useDeferredMM(ref, (mm) => {
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.tech-label', {
        y: 16,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.tech-label', start: 'top 90%', once: true },
      })
    })
  })

  return (
    <section
      ref={ref}
      aria-label={t.techStack}
      className='relative z-10 flex justify-center flex-col w-full bg-[#232323] border-y border-white/10'
    >
      <div className='max-w-6xl mx-auto px-6 md:px-12'>
        <p className='tech-label font-mono text-sm uppercase tracking-[0.3em] py-5 text-white/50'>
          Tech Stack
        </p>
      </div>

      <div
        className='relative overflow-hidden w-full pb-6 text-white text-4xl md:text-5xl'
        style={{ contain: 'layout paint' }}
      >
        <Visible rootMargin='100px'>
          <LogoLoop logos={techLogos} layout='line' bend={0} magnify={0} labels='hover' muted={0} />
        </Visible>
        <div
          aria-hidden
          className='pointer-events-none absolute inset-y-0 left-0 w-[10%] bg-gradient-to-r from-[#232323] to-transparent'
        />
        <div
          aria-hidden
          className='pointer-events-none absolute inset-y-0 right-0 w-[10%] bg-gradient-to-l from-[#232323] to-transparent'
        />
      </div>
    </section>
  )
})

const About = memo(function About({ t }) {
  const ref = useRef(null)
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const isTablet = useMediaQuery('(min-width: 768px)')

  useParallax(ref)

  useDeferredMM(ref, (mm) => {
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap
        .timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: '#about', start: 'top 55%', once: true },
        })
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
  })

  const infoCards = useMemo(
    () => [
      { icon: <Code2 className='w-5 h-5' />, label: t.infoFocus, value: t.infoFocusValue },
      { icon: <Layers className='w-5 h-5' />, label: t.infoService, value: t.infoServiceValue },
      { icon: <Languages className='w-5 h-5' />, label: t.infoLang, value: t.infoLangValue },
    ],
    [t]
  )

  return (
    <section
      ref={ref}
      id='about'
      className='relative w-full min-h-dvh h-auto bg-[#232323] overflow-hidden flex items-center'
    >
      <h2
        aria-hidden='true'
        className='absolute top-16 left-6 text-[20vw] font-extrabold leading-none text-transparent select-none pointer-events-none'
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
        {reduceMotion || LOW_END ? (
          <div className='relative w-full md:w-[115%] h-[40vh] md:h-[65vh]'>
            <img
              src={elecLogo}
              alt='Logo JA'
              className='w-full h-full object-contain'
              decoding='async'
            />
          </div>
        ) : (
          <Visible
            role='img'
            aria-label='Logo JA'
            className='relative w-full md:w-[115%] h-[40vh] md:h-[65vh]'
            rootMargin='300px 0px'
            mountDelay={400}
            unmountDelay={800}
          >
            <ElectricLogo
              src={elecLogo}
              color='#c2fff1'
              glowColor='#b6f500'
              scale={0.55}
              strands={3}
              bend={0.3}
              crackle={1.2}
              arcs={1}
              speed={2}
              interactive={isTablet}
              intensity={1.2}
              glow={0.1}
              thickness={0.5}
              flicker={1}
              fill={4}
              cursorRadius={160}
            />
          </Visible>
        )}

        <div data-speed='-0.4' className='max-w-xl will-change-transform'>
          <p className='about-label text-sm uppercase tracking-[0.3em] text-white/50 mb-3'>
            {t.aboutMe}
          </p>
          <h2 className='about-title text-4xl md:text-5xl font-bold text-white mb-6'>{t.hello}</h2>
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
            {infoCards.map((item) => (
              <div
                key={item.label}
                className='about-card group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-[#b6f500]/50 hover:bg-white/[0.07]'
              >
                <div
                  aria-hidden
                  className='pointer-events-none absolute -top-10 -right-10 h-28 w-28 opacity-0 transition-opacity duration-300 group-hover:opacity-100'
                  style={{
                    background: 'radial-gradient(circle, rgba(182,245,0,0.25) 0%, transparent 70%)',
                  }}
                />
                <div className='mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#b6f500]/10 text-[#b6f500] transition-colors group-hover:bg-[#b6f500] group-hover:text-black'>
                  {item.icon}
                </div>
                <p className='font-mono text-[11px] uppercase tracking-[0.25em] text-white/40'>
                  {item.label}
                </p>
                <p className='mt-1 text-sm font-semibold leading-snug text-white'>{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
})

const ProjectCard = memo(function ProjectCard({ item, idx, desc, visitLabel }) {
  return (
    <article className={`project-step-card ${idx % 2 === 1 ? 'lg:mt-10' : ''}`}>
      <div className='group relative h-full flex flex-col justify-between rounded-[28px] border border-white/10 bg-[#232323] p-6 sm:p-7 lg:p-8 overflow-hidden transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-[#b6f500]/50'>
        <div aria-hidden className='absolute top-0 left-0 right-0 h-0.5 bg-[#b6f500]' />

        <div>
          <div className='flex items-center justify-between gap-3 mb-3'>
            <span className='font-mono text-xs tracking-[0.25em] text-[#b6f500]'>
              PROJECT {item.id}
            </span>
            <span className='font-mono text-[11px] uppercase tracking-wider text-white/45'>
              {item.category}
            </span>
          </div>

          <h3 className='font-heading text-2xl lg:text-3xl font-bold text-white'>{item.title}</h3>

          <div className='mt-5 rounded-2xl overflow-hidden border border-white/10 bg-[#181818] aspect-16/10'>
            <a
              href={item.link}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={item.title}
              className='block w-full h-full'
            >
              <img
                src={item.image}
                alt={item.title}
                width={800}
                height={500}
                loading='lazy'
                decoding='async'
                className='w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]'
              />
            </a>
          </div>

          <p className='mt-4 text-sm lg:text-[15px] text-white/70 leading-relaxed'>{desc}</p>
        </div>

        <div className='mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3'>
          <div className='flex flex-wrap items-center gap-2'>
            {item.stack.map((tech) => (
              <span
                key={tech}
                className='rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/75'
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href={item.link}
            target='_blank'
            rel='noopener noreferrer'
            className='shrink-0 font-mono text-xs uppercase tracking-wider text-[#b6f500] hover:underline'
          >
            {visitLabel}
          </a>
        </div>
      </div>
    </article>
  )
})

const Projects = memo(function Projects({ t }) {
  const ref = useRef(null)

  useDeferredMM(
    ref,
    (mm) => {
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
          scrollTrigger: { trigger: '#projects', start: 'top 75%', once: true },
        })

        const cards = gsap.utils.toArray('.project-step-card')
        gsap.set(cards, { y: 50, opacity: 0 })
        ScrollTrigger.batch(cards, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.12,
              ease: 'power3.out',
              overwrite: true,
              clearProps: 'all',
            }),
        })
      })
    },
    800
  )

  return (
    <section
      ref={ref}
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
              {t.projectsTitle}
              <span className='text-[#b6f500]'>.</span>
            </h2>
          </div>

          <div className='project-reveal-head flex flex-col sm:flex-row sm:items-center gap-6 lg:max-w-xl'>
            <p className='text-white/60 text-sm sm:text-base leading-relaxed'>{t.projectsDesc}</p>
            <div className='shrink-0 border-l border-white/15 pl-5 font-mono'>
              <span className='block text-2xl font-bold text-[#b6f500]'>
                {String(projects.length).padStart(2, '0')}
              </span>
              <span className='text-[11px] uppercase tracking-[0.2em] text-white/45'>
                {t.projectsCount}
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
              <ProjectCard
                key={item.id}
                item={item}
                idx={idx}
                desc={t[item.descKey]}
                visitLabel={t.visit}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
})

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

const fieldCls =
  'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors duration-150 focus:border-[#b6f500]/70 focus:outline-none'

const Contact = memo(function Contact({ t }) {
  const ref = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  useDeferredMM(
    ref,
    (mm) => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.contact-reveal', {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: { trigger: '#contact', start: 'top 60%', once: true },
        })
      })
    },
    800
  )

  const onSubmit = useCallback(
    async (e) => {
      e.preventDefault()
      const form = e.currentTarget
      const data = new FormData(form)
      if (data.get('company')) return // honeypot: hanya diisi bot

      const name = String(data.get('name') || '').trim()
      const email = String(data.get('email') || '').trim()
      const message = String(data.get('message') || '').trim()

      setStatus('sending')
      try {
        if (FORM_ENDPOINT) {
          const res = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: data,
          })
          if (!res.ok) throw new Error('send failed')
          form.reset()
          setStatus('success')
        } else {
          const subject = encodeURIComponent(`${t.mailSubject} ${name}`)
          const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
          window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
          setStatus('success')
        }
      } catch {
        setStatus('error')
      }
    },
    [t.mailSubject]
  )

  const resetStatus = useCallback(() => {
    setStatus((s) => (s === 'success' || s === 'error' ? 'idle' : s))
  }, [])

  const sending = status === 'sending'

  return (
    <section
      ref={ref}
      id='contact'
      className='relative min-h-dvh h-auto w-full bg-[#232323] border-t border-white/10 py-24 md:py-32 flex items-center overflow-hidden'
    >
      <div
        aria-hidden
        className='pointer-events-none absolute -top-40 -right-40 h-[32rem] w-[32rem]'
        style={{ background: 'radial-gradient(circle, rgba(182,245,0,0.10) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden
        className='pointer-events-none absolute -bottom-48 -left-40 h-[28rem] w-[28rem]'
        style={{ background: 'radial-gradient(circle, rgba(182,245,0,0.06) 0%, transparent 70%)' }}
      />

      <div className='relative z-10 w-full max-w-6xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center'>
        <div>
          <p className='contact-reveal font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-[#b6f500] mb-4'>
            {t.labelContact}
          </p>
          <h2 className='contact-reveal font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]'>
            {t.contactTitle}
          </h2>
          <p className='contact-reveal mt-6 max-w-lg text-white/60 text-base sm:text-lg leading-relaxed'>
            {t.contactDesc}
          </p>

          <div className='contact-reveal mt-6 inline-flex items-center gap-3 rounded-full border border-[#b6f500]/30 bg-[#b6f500]/10 px-4 py-2 text-sm font-medium text-[#b6f500]'>
            <span className='relative flex h-2.5 w-2.5'>
              <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b6f500] opacity-60' />
              <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-[#b6f500]' />
            </span>
            {t.availability}
          </div>

          <p className='contact-reveal mt-10 mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-white/40'>
            {t.contactVia}
          </p>
          <ul className='contact-reveal flex flex-col gap-3 max-w-md'>
            {contactLinks.map((c) => (
              <li key={c.key}>
                <a
                  href={c.href}
                  target={c.key === 'email' ? undefined : '_blank'}
                  rel={c.key === 'email' ? undefined : 'noopener noreferrer'}
                  className='group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-3.5 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-[#b6f500]/50 hover:bg-white/[0.07]'
                >
                  <span className='inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#b6f500]/10 text-[#b6f500] transition-colors group-hover:bg-[#b6f500] group-hover:text-black'>
                    {c.icon}
                  </span>
                  <span className='min-w-0 flex-1'>
                    <span className='block font-mono text-[11px] uppercase tracking-[0.25em] text-white/40'>
                      {c.label}
                    </span>
                    <span className='block truncate text-sm font-semibold text-white'>{c.value}</span>
                  </span>
                  <ArrowUpRight className='w-5 h-5 shrink-0 text-white/30 transition-colors group-hover:text-[#b6f500]' />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className='contact-reveal relative overflow-hidden rounded-[28px] border border-white/10 bg-[#1C1C1C] p-6 sm:p-8'>
          <div aria-hidden className='absolute top-0 left-0 right-0 h-0.5 bg-[#b6f500]' />

          <div className='flex items-center justify-between gap-3 mb-6'>
            <h3 className='font-heading text-2xl font-bold text-white'>{t.formTitle}</h3>
          </div>

          <form onSubmit={onSubmit} onChange={resetStatus} className='flex flex-col gap-5'>
            <input
              type='text'
              name='company'
              tabIndex={-1}
              autoComplete='off'
              aria-hidden='true'
              className='hidden'
            />

            <div className='grid sm:grid-cols-2 gap-5'>
              <div>
                <label
                  htmlFor='contact-name'
                  className='block mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50'
                >
                  {t.formName}
                </label>
                <input
                  id='contact-name'
                  name='name'
                  type='text'
                  required
                  autoComplete='name'
                  placeholder={t.formNamePh}
                  className={fieldCls}
                />
              </div>
              <div>
                <label
                  htmlFor='contact-email'
                  className='block mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50'
                >
                  {t.formEmail}
                </label>
                <input
                  id='contact-email'
                  name='email'
                  type='email'
                  required
                  autoComplete='email'
                  placeholder={t.formEmailPh}
                  className={fieldCls}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor='contact-message'
                className='block mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50'
              >
                {t.formMessage}
              </label>
              <textarea
                id='contact-message'
                name='message'
                required
                rows={5}
                placeholder={t.formMessagePh}
                className={`${fieldCls} resize-none`}
              />
            </div>

            <button
              type='submit'
              disabled={sending}
              className='inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#b6f500] px-9 font-body text-base font-semibold text-black transition-[background-color,transform,opacity] duration-150 hover:bg-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 md:h-12 md:text-sm'
            >
              {sending ? t.formSending : t.formSend}
              {!sending && <Send className='w-4 h-4' />}
            </button>

            <div role='status' aria-live='polite' className='min-h-5 text-sm'>
              {status === 'success' && (
                <p className='flex items-center gap-2 text-[#b6f500]'>
                  <Check className='w-4 h-4 shrink-0' />
                  {FORM_ENDPOINT ? t.formSuccess : t.formSuccessMail}
                </p>
              )}
              {status === 'error' && <p className='text-red-400'>{t.formError}</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
})

const Footer = memo(function Footer({ t }) {
  const year = new Date().getFullYear()
  const navLinks = [
    { label: t.labelHome, href: '#hero' },
    { label: t.labelAbout, href: '#about' },
    { label: t.labelProject, href: '#projects' },
    { label: t.labelContact, href: '#contact' },
  ]

  return (
    <footer className='relative w-full bg-[#181818] border-t border-white/10'>
      <div className='max-w-6xl mx-auto px-6 md:px-10 pt-14 pb-8'>
        <div className='flex flex-col md:flex-row md:items-start justify-between gap-10'>
          <div className='max-w-sm'>
            <p className='font-heading text-2xl font-bold text-white'>
              Jhonathan Alvino<span className='text-[#b6f500]'>.</span>
            </p>
            <p className='mt-3 text-sm text-white/50 leading-relaxed'>{t.footerTagline}</p>
          </div>

          <nav aria-label='Footer' className='flex flex-wrap gap-x-8 gap-y-3'>
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className='font-mono text-xs uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-[#b6f500]'
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className='flex items-center gap-3'>
            {contactLinks
              .filter((c) => c.key !== 'email')
              .map((c) => (
                <a
                  key={c.key}
                  href={c.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={c.label}
                  className='inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-[#b6f500] hover:bg-[#b6f500] hover:text-black'
                >
                  {c.icon}
                </a>
              ))}
          </div>
        </div>

        <div className='mt-12 pt-6 border-t border-white/10 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4'>
          <p className='text-xs text-white/40'>
            © {year} Jhonathan Alvino. {t.footerRights}
          </p>
          <a
            href='#hero'
            className='inline-flex items-center gap-2 self-start font-mono text-xs uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-[#b6f500] sm:self-auto'
          >
            {t.backToTop}
            <ArrowUp className='w-4 h-4' />
          </a>
        </div>
      </div>
    </footer>
  )
})

/* -------------------------------------------------------------------------- */
/*  App                                                                       */
/* -------------------------------------------------------------------------- */

function App() {
  const [lang, setLang] = useState('id')
  const t = translation[lang]
  const toggleLang = useCallback(() => setLang((l) => (l === 'id' ? 'en' : 'id')), [])

  useEffect(() => {
    let idle = 0
    const timer = setTimeout(() => {
      const preload = () => {
        loadElectricLogo()
      }
      if ('requestIdleCallback' in window) idle = requestIdleCallback(preload, { timeout: 3000 })
      else preload()
    }, 3500)
    return () => {
      clearTimeout(timer)
      if (idle) cancelIdleCallback(idle)
    }
  }, [])

  return (
    <>
      <Header lang={lang} onToggleLang={toggleLang} t={t} />

      <main>
        <Hero t={t} />
        <TechStrip t={t} />
        <About t={t} />
        <Projects t={t} />
        <Contact t={t} />
      </main>

      <Footer t={t} />
    </>
  )
}

export default App
