import { useEffect } from 'react'
import './App.css'
import GooeyNav from './components/GooeyNav';
import DotGrid from './components/DotGrid';
import { Home, User, FolderGit2, Mail } from 'lucide-react';

const items = [
  { label: 'Home', href: '#hero', icon: <Home className='w-4 h-auto'/>},
  { label: 'About', href: '#about', icon: <User className='w-4 h-auto'/>},
  { label: 'Work', href: '#', icon: <FolderGit2 className='w-4 h-auto'/>},
  { label: 'Contact', href: '#', icon: <Mail className='w-4 h-auto'/>}
];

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

function App() {
  useParallax();

  return (
    <>
      <header className='fixed top-[3%] left-0 w-full flex justify-center z-50'>
        <nav>
          <GooeyNav
            items={items}
            initialActiveIndex={0}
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
            onChange={(index, item) => console.log(index, item.label)}
          />
        </nav>
      </header>

      <main>
<section
  id='hero'
  className='relative w-full min-h-dvh overflow-hidden flex flex-col bg-[#1C1C1C]'
>
  {/* BACKGROUND: DotGrid, dibuat lebih tenang */}
  <div className='absolute inset-0'>
    <DotGrid
      baseColor="#2c2836"
      activeColor="#b6f500"
      shape="circle"
      dotSize={3}
      gap={28}
      proximity={200}
      strength={0.3}
      bounce={0.5}
      tension={0.25}
      returnDuration={1.05}
      shockRadius={260}
      shockStrength={3}
      swell={0.5}
      stretch={0.2}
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
      PORTFOLIO
    </span>
  </div>

  <div
    data-speed='-0.1'
    className='relative z-10 flex-1 flex items-center px-6 md:px-12 will-change-transform pointer-events-none'
  >
    <div className='max-w-3xl'>
      <p className='font-mono text-sm uppercase tracking-[0.3em] text-white/50 mb-6'>
        Frontend Developer
      </p>

      <h1 className='font-heading font-bold text-white leading-[0.95] tracking-tight text-6xl md:text-8xl'>
        Jhonathan
        <br />
        Alvino<span className='text-[#B6F500]'>.</span>
      </h1>

      <p className='mt-8 max-w-md text-lg text-white/60 leading-relaxed'>
        Membangun antarmuka web yang cepat, rapi, dan nyaman dipakai.
      </p>

      <div className='mt-10 flex flex-wrap items-center gap-4 pointer-events-auto'>
        <a
          href='#about'
          className='px-6 py-3 rounded-full bg-[#B6F500] text-[#1C1C1C] font-medium hover:bg-white transition-colors'
        >
          Lihat tentang saya
        </a>
        <a
          href='#'
          className='px-6 py-3 rounded-full border border-white/20 text-white hover:border-white/60 transition-colors'
        >
          Hubungi saya
        </a>
      </div>
    </div>
  </div>

</section>

        <section
          id='about'
          className='relative w-full min-h-dvh bg-[#232323] overflow-hidden flex items-center'
        >
          <h2
            data-speed='0.35'
            className='absolute top-0 left-6 text-[20vw] font-extrabold leading-none text-transparent select-none pointer-events-none will-change-transform'
            style={{ WebkitTextStroke: '2px rgba(255,255,255,0.1)' }}
          >
            ABOUT
          </h2>

          <div
            data-speed='0.5'
            className='absolute top-10 right-10 w-72 h-72 rounded-full bg-indigo-500/40 blur-2xl will-change-transform'
          />

          <div
            data-speed='-0.35'
            className='absolute bottom-16 left-10 will-change-transform'
          >
            <div className='w-32 h-32 rounded-3xl border-2 border-white/30 rotate-12' />
          </div>

          <div className='relative z-10 max-w-5xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center'>
            <div data-speed='-0.1' className='will-change-transform'>
              <p className='text-sm uppercase tracking-[0.3em] text-white/50 mb-3'>
                About Me
              </p>
              <h2 className='text-4xl md:text-5xl font-bold text-white mb-6'>
                Halo, saya Jhonathan.
              </h2>
              <p className='text-white/70 leading-relaxed mb-4'>
                Saya seorang Frontend Developer yang fokus pada React dan Tailwind CSS.
                Saya suka mengubah desain menjadi website yang responsif, cepat, dan
                punya detail interaksi yang halus.
              </p>
              <p className='text-white/70 leading-relaxed'>
                Di luar kode, saya terus belajar hal baru soal UI, animasi, dan
                performa web.
              </p>

              <div className='flex flex-wrap gap-2 mt-6'>
                {['React', 'Tailwind CSS', 'JavaScript', 'Vite'].map((s) => (
                  <span
                    key={s}
                    className='px-3 py-1 text-sm rounded-full border border-white/15 text-white/80'
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div data-speed='0.2' className='will-change-transform'>
              <div className='aspect-[4/5] w-full max-w-sm mx-auto rounded-3xl bg-gradient-to-br from-indigo-500/40 to-fuchsia-500/30 border border-white/10 flex items-center justify-center text-white/50'>
                Foto / ProfileCard
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default App    