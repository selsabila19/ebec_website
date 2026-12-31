import { useEffect, useRef, useState } from 'react'
import type { ReactNode, RefObject } from 'react'

const shell = 'mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-[6.15%]'
const heading = 'font-display font-extrabold tracking-[-0.045em]'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 bg-wine px-5 text-sm font-bold text-white transition-colors hover:bg-[#a32b4d]'
const iconButton = 'grid size-11 shrink-0 place-items-center border border-current/25 transition-colors hover:bg-current/10'
const navigation = [['Home', 'home'], ['Ignite', 'ignite'], ['Our Events', 'events'], ['Core Team', 'team'], ['About Us', 'about']]

// Replace the sample archive, event information, photos and roles with verified club content.
const editions = [
  { year: '2023', number: '01', title: 'The First Spark', intro: 'First conversations, connections, and ideas.', description: 'An opening edition concept that introduces the student community to entrepreneurship through practical conversations, shared ideas, and first connections.', companies: ['Participating companies to be confirmed'], partners: ['Edition partners to be confirmed'], speakers: ['Speaker names and affiliations to be confirmed'], highlights: ['Entrepreneurship talks', 'Student collaboration', 'Community meetup'], gallery: [2, 1, 6] },
  { year: '2024', number: '02', title: 'Building What’s Next', intro: 'How an idea takes shape as a venture.', description: 'An edition concept centered on the decisions that shape a new venture, from understanding a market to finding the right people to build with.', companies: ['Participating companies to be confirmed'], partners: ['Edition partners to be confirmed'], speakers: ['Speaker names and affiliations to be confirmed'], highlights: ['Industry panel', 'Venture design workshop', 'Peer feedback'], gallery: [5, 4, 6] },
  { year: '2025', number: '03', title: 'From Ideas to Impact', intro: 'Turning early ideas into something worth building.', description: 'A meeting point for ambitious students, founders, and industry leaders. This edition concept puts the focus on turning an early idea into something worth building.', companies: ['Participating companies to be confirmed'], partners: ['Edition partners to be confirmed'], speakers: ['Speaker names and affiliations to be confirmed'], highlights: ['Founder conversations', 'Hands-on workshops', 'Networking sessions'], gallery: [1, 2, 3] },
].sort((a, b) => Number(a.year) - Number(b.year))
const photos = [
  'A conference audience listening to a presentation',
  'Students collaborating around a workshop table',
  'Two attendees in conversation at a networking event',
  'Students working together at a laptop',
  'A speaker presenting during a panel discussion',
  'Attendees networking in a modern foyer',
]
const events = [
  { title: 'Startup Essentials', type: 'Workshop', date: 'Date to be announced', photo: 4, text: 'A practical introduction to testing an idea, understanding your audience, and taking the first steps toward a venture.' },
  { title: 'The Founder’s Table', type: 'Panel Discussion', date: 'Date to be announced', photo: 5, text: 'An honest conversation about the decisions, setbacks, and small wins that shape the founder journey.' },
  { title: 'Beyond the Classroom', type: 'Networking', date: 'Date to be announced', photo: 6, text: 'Students and professionals meet to exchange perspectives and make connections beyond their usual circles.' },
]
const roles = ['President', 'Vice President', 'Head of External Relations', 'Head of Operations']
const asset = (file: string) => `${import.meta.env.BASE_URL}ebec/${file}.webp`
const eventImage = (n: number) => asset(`events-${n}`)
const emblem = `${import.meta.env.BASE_URL}ebec/emblem.svg`

function Icon({ name, size = 18 }: { name: 'close' | 'menu' | 'image' | 'previous' | 'next'; size?: number }) {
  const paths = {
    close: 'm6 6 12 12M18 6 6 18', menu: 'M4 7h16M4 12h16M4 17h16',
    image: 'M4 4h16v16H4zM4 16l5-5 4 4 3-3 4 4M15 8h.01',
    previous: 'M20 12H4m6-6-6 6 6 6', next: 'M4 12h16m-6-6 6 6-6 6',
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function Brand() {
  return <a href="#home" aria-label="EBEC home" className="inline-flex min-h-11 w-fit items-center gap-2.5">
    <img src={emblem} alt="" width="36" height="36" />
    <span className="font-display text-[26px] leading-none font-extrabold tracking-[0.13em]">EBEC</span>
  </a>
}

function Cravate({ className }: { className?: string }) {
  return <svg aria-hidden="true" width="11" height="20" viewBox="0 0 38 142" fill="currentColor" className={className}><path d="M10 0h18l7 29-16 8-16-8 7-29Zm2 40 7 3 7-3 12 82-19 19-19-19 12-82Z" /></svg>
}

function PhotoPicker({ count, slide, onPick }: { count: number; slide: number; onPick: (index: number) => void }) {
  return <div role="group" aria-label="Choose a gallery photo" className="flex w-fit bg-[#221b20]">
    {Array.from({ length: count }, (_, i) => <button key={i} type="button" aria-label={`Show photo ${i + 1}`} aria-pressed={slide === i} onClick={() => onPick(i)} className={`size-11 border-b-2 text-sm font-bold tabular-nums transition-colors hover:bg-white/15 ${slide === i ? 'border-rose text-rose' : 'border-transparent text-white'}`}>{String(i + 1).padStart(2, '0')}</button>)}
  </div>
}

function Picture({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failedSrc, setFailedSrc] = useState('')
  return failedSrc === src
    ? <div role="img" aria-label={`${alt || 'Event photo'} unavailable`} className={`grid place-items-center bg-[#35232b] text-white ${className}`}><span className="flex items-center gap-2 text-sm"><Icon name="image" /> Photo unavailable</span></div>
    : <img src={src} alt={alt} loading="lazy" onError={() => setFailedSrc(src)} className={`object-cover ${className}`} />
}

function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`flex items-center gap-3 text-sm font-bold tracking-[0.17em] uppercase ${light ? 'text-rose' : 'text-wine'}`}><Cravate className="shrink-0" />{children}</p>
}

function RedThread({ main }: { main: RefObject<HTMLElement | null> }) {
  const track = useRef<SVGPathElement>(null)
  const stitch = useRef<SVGPathElement>(null)

  useEffect(() => {
    const page = main.current
    const path = track.current
    const line = stitch.current
    const hero = page?.querySelector<HTMLElement>('#home')
    if (!page || !path || !line || !hero) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let length = 0
    const paint = () => {
      frame = 0
      if (!length) return
      const reach = window.innerHeight * .83 - page.getBoundingClientRect().top
      // Follow the path's actual vertical position, including the bend out of the hero.
      let low = 0
      let high = length
      for (let i = 0; i < 12 && !reduced.matches; i++) {
        const sample = (low + high) / 2
        if (path.getPointAtLength(sample).y < reach) low = sample
        else high = sample
      }
      line.style.strokeDashoffset = reduced.matches ? '0' : String(1 - low / length)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint) }
    const measure = () => {
      const { width, height, top } = page.getBoundingClientRect()
      const edge = width < 640 ? 8 : Math.min(34, width * .024)
      const y = hero.offsetHeight
      const middle = width / 2
      const seams = Array.from(page.querySelectorAll('section')).slice(1).map((section) => {
        const boundary = section.getBoundingClientRect().top - top
        const offset = Math.max(boundary + 32, y + 46)
        const notch = width < 640 ? 5 : 8
        return `L${edge} ${offset} l${notch} 12 -${notch} 12`
      }).join(' ')
      const d = `M${middle} ${y - 57} C${middle} ${y - 21} ${middle * .85} ${y - 11} ${middle * .66} ${y - 7} S${edge} ${y + 1} ${edge} ${y + 32} ${seams} L${edge} ${Math.max(y + 70, height - 38)} l7 14 -7 15`
      path.setAttribute('d', d)
      line.setAttribute('d', d)
      length = path.getTotalLength()
      schedule()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(page)
    for (const section of page.querySelectorAll('section')) observer.observe(section)
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    reduced.addEventListener('change', schedule)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      reduced.removeEventListener('change', schedule)
    }
  }, [main])

  return <svg aria-hidden="true" focusable="false" width="100%" height="100%" fill="none" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
    <path ref={track} stroke="#8d2035" strokeOpacity=".19" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    <path ref={stitch} pathLength="1" stroke="#a63148" strokeWidth="1.5" strokeDasharray="1" strokeDashoffset="1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
}

function Timeline({ selected, onSelect }: { selected: number; onSelect: (index: number) => void }) {
  const viewport = useRef<HTMLDivElement>(null)
  const showActive = useRef(false)
  useEffect(() => {
    const rail = viewport.current
    const card = rail?.querySelector<HTMLElement>(`[data-chapter="${selected}"]`)
    if (!rail || !card) return
    if (showActive.current) {
      rail.scrollTo({ left: card.offsetLeft - (rail.clientWidth - card.offsetWidth) / 2, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    }
    showActive.current = true
  }, [selected])

  return <div className="mt-9 border-t border-[#ded5d7] pt-5 sm:mt-11">
    <div ref={viewport} role="group" aria-label="Ignite editions, earliest to latest" className="relative mt-3 grid snap-x snap-mandatory auto-cols-[minmax(0,82%)] grid-flow-col gap-4 overflow-x-auto overscroll-x-contain pt-1 pb-3 sm:auto-cols-[calc((100%-1rem)/2)] lg:auto-cols-[calc((100%-2rem)/3)]" onKeyDown={(event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      const current = Number((event.target as HTMLElement).closest<HTMLElement>('[data-chapter]')?.dataset.chapter)
      if (!Number.isFinite(current)) return
      event.preventDefault()
      const next = Math.min(editions.length - 1, Math.max(0, current + (event.key === 'ArrowRight' ? 1 : -1)))
      onSelect(next)
      viewport.current?.querySelector<HTMLElement>(`[data-chapter="${next}"]`)?.focus({ preventScroll: true })
    }}>
      {editions.map((entry, index) => {
        const chosen = index === selected
        return <button type="button" data-chapter={index} key={entry.year} aria-pressed={chosen} aria-controls="edition-panel" onClick={() => onSelect(index)} className="group relative flex min-w-0 snap-center flex-col pt-9 text-left outline-offset-[-2px]">
          <span aria-hidden="true" className={`pointer-events-none absolute top-4 left-0 h-px bg-[#d3bec3] ${index === editions.length - 1 ? 'right-0' : '-right-4'}`}>
            <span className={`absolute inset-0 origin-left bg-wine transition-transform duration-500 ${index < selected ? 'scale-x-100' : chosen ? 'scale-x-50' : 'scale-x-0'}`} />
          </span>
          <span aria-hidden="true" className={`absolute top-4 left-1/2 grid size-6 -translate-1/2 place-items-center rounded-full transition-colors ${chosen ? 'bg-wine text-white' : 'bg-paper text-wine'}`}>
            {chosen ? <Cravate className="h-4 w-2" /> : <span className={`size-2 rotate-45 border border-wine ${index < selected ? 'bg-wine' : 'bg-paper'}`} />}
          </span>
          <div className={`flex h-full w-full flex-col overflow-hidden border bg-white transition-colors group-hover:border-wine ${chosen ? 'border-wine' : 'border-[#ded5d7]'}`}>
            <div className="relative aspect-[2/1] w-full overflow-hidden bg-ink">
              <Picture src={eventImage(entry.gallery[0])} alt="" className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="absolute bottom-3 left-4 font-display text-4xl leading-none font-extrabold tracking-tight text-white sm:text-5xl">{entry.year}</span>
            </div>
            <div className="flex flex-1 flex-col gap-1 p-4">
              <span className={`font-display text-lg leading-tight font-bold ${chosen ? 'text-wine' : 'text-ink'}`}>{entry.title}</span>
              <span className="text-sm leading-relaxed text-muted">{entry.intro}</span>
            </div>
          </div>
        </button>
      })}
    </div>
  </div>
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [selected, setSelected] = useState(0)
  const [slide, setSlide] = useState(0)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const main = useRef<HTMLElement>(null)
  const menu = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const editionPanel = useRef<HTMLElement>(null)
  const selectEdition = (index: number) => {
    if (index < 0 || index >= editions.length || index === selected) return
    setSelected(index)
    setSlide(0)
  }
  const edition = editions[selected]
  const photo = edition.gallery[slide]
  const changeSlide = (delta: number) => setSlide((v) => (v + delta + edition.gallery.length) % edition.gallery.length)

  useEffect(() => {
    const onScroll = () => {
      const current = [...navigation].reverse().find(([, id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 145)
      setActive(current?.[1] ?? 'home')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])

  useEffect(() => {
    if (galleryOpen && !dialog.current?.open) dialog.current?.showModal()
    if (galleryOpen) {
      const previous = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = previous }
    }
  }, [galleryOpen])

  return <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
    <header className="sticky top-0 z-30 border-b border-white/12 bg-[#151316] text-white">
      <div className={`${shell} flex h-[73px] items-center justify-between gap-6`}>
        <div className="flex items-center gap-4">
          <Brand />
          <span className="hidden border-l border-white/20 pl-4 text-sm leading-[1.25] text-[#d9d0d4] xl:block">ENSIA Business &amp;<br />Entrepreneurship Club</span>
        </div>
        <nav aria-label="Main navigation" className="hidden h-full items-center gap-7 lg:flex">
          {navigation.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={`relative flex h-full items-center text-sm font-semibold transition-colors hover:text-rose ${active === id ? 'text-white after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-rose' : 'text-[#d9d0d4]'}`}>{label}</a>)}
        </nav>
        <a href="#contact" className="hidden min-h-11 items-center border border-white/30 px-4 text-sm font-bold transition-colors hover:border-rose hover:text-rose lg:inline-flex">Get in touch</a>
        <button ref={menu} type="button" aria-expanded={mobileOpen} aria-controls="mobile-nav" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} className={`${iconButton} lg:hidden`} onClick={() => setMobileOpen(!mobileOpen)}><Icon name={mobileOpen ? 'close' : 'menu'} /></button>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!mobileOpen} className={`${shell} border-t border-white/15 py-3 lg:hidden`} onKeyDown={(e) => { if (e.key === 'Escape') { setMobileOpen(false); menu.current?.focus() } }}>
        {[...navigation, ['Get in touch', 'contact']].map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMobileOpen(false)} aria-current={active === id ? 'location' : undefined} className="flex min-h-11 items-center border-b border-white/10 text-sm font-semibold aria-[current=location]:text-rose">{label}</a>)}
      </nav>
    </header>

    <main id="main" ref={main} className="relative">
      <RedThread main={main} />
      <section id="home" aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-[#171318] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_44%,#302028,transparent_72%)]">
          <svg viewBox="0 0 1080 680" fill="none" focusable="false" className="w-[max(760px,95vw)] max-w-[1600px] shrink-0 motion-safe:supports-[animation-timeline:scroll()]:[animation:thread-parallax_linear_both] motion-safe:supports-[animation-timeline:scroll()]:[animation-timeline:view()]">
            <path d="M276 75 22 208l129 252c65 111 207 193 389 276 182-83 324-165 389-276l129-252L804 75c-29 199-112 386-264 510C388 461 305 274 276 75Z" fill="#3d2730" fillOpacity=".48" stroke="#aa6d79" strokeOpacity=".15" strokeWidth="2" />
            <path d="M263 105 61 215l110 220c68 114 211 202 369 274 158-72 301-160 369-274l110-220-202-110" stroke="#ba8791" strokeOpacity=".17" strokeWidth="2" />
            <path d="M540 3c-72 50-142 79-236 102l114 184 67-95c-30-25-51-51-67-82L540 40l122 72c-16 31-37 57-67 82l67 95 114-184C682 82 612 53 540 3Z" fill="#67515a" fillOpacity=".19" stroke="#ba8791" strokeOpacity=".14" strokeWidth="2" />
            <path d="M517 202h46l18 60-41 22-41-22 18-60Zm4 91 19 9 19-9 43 218-62 55-62-55 43-218Z" fill="#9b354d" fillOpacity=".3" stroke="#cb667a" strokeOpacity=".17" strokeWidth="2" />
          </svg>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#17131858_15%,transparent_68%),linear-gradient(0deg,#171318_0%,transparent_28%)]" />
        </div>
        <div className={`${shell} relative flex min-h-[565px] flex-col items-center justify-center pt-14 pb-25 text-center lg:min-h-[650px] lg:pt-18 lg:pb-28`}>
          <div className="rounded-full border border-rose/30 bg-[#331b25] px-4 py-2">
            <Kicker light>EBEC <span className="text-[#f4dce3]">/</span> ENSIA, Algeria</Kicker>
          </div>
          <h1 id="hero-heading" className={`${heading} mt-7 text-[clamp(2.65rem,6.5vw,6.5rem)] leading-[1.04]`}>Where ambition<br /><span className="font-editorial font-semibold tracking-[-0.055em] text-rose italic">becomes action.</span></h1>
          <p className="mt-6 max-w-[560px] text-base leading-relaxed text-[#ede2e6] sm:text-lg">The ENSIA Business &amp; Entrepreneurship Club brings students and industry together to turn promising ideas into real ventures.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#contact" className={`${primary} px-6`}>JOIN US</a>
            <a href="#about" className="inline-flex min-h-12 items-center border border-white/40 bg-[#171318]/55 px-5 text-sm font-bold transition-colors hover:bg-white hover:text-ink">Discover EBEC</a>
          </div>
          <div aria-hidden="true" className="absolute inset-x-5 bottom-10 border-t border-white/25 sm:inset-x-10 lg:inset-x-[6.15%]" />
        </div>
      </section>

      <section id="ignite" aria-labelledby="ignite-heading" className={`${shell} pt-15 pb-20 lg:pt-20 lg:pb-26`}>
        <div className="grid items-end gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div>
            <Kicker>01 / Our flagship event</Kicker>
            <h2 id="ignite-heading" className={`${heading} mt-3 text-[clamp(4.5rem,10vw,9rem)] leading-[0.95]`}>IGNITE</h2>
          </div>
          <p className="max-w-md pb-1 text-base leading-relaxed text-muted sm:text-lg lg:justify-self-end">Meet the founders, teams, and industry leaders building the next generation of Algerian ventures. Explore the editions of EBEC’s flagship entrepreneurship event.</p>
        </div>
        <article id="edition-panel" ref={editionPanel} tabIndex={-1} aria-label={`Ignite ${edition.year}`} className="mt-9 min-w-0 overflow-hidden bg-[#221b20] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine sm:mt-11">
        <div key={edition.year} className="grid motion-safe:animate-edition-reveal lg:grid-cols-[1.13fr_0.87fr]">
          <div className="relative min-w-0">
            <button type="button" className="group relative block h-[clamp(240px,45vw,430px)] w-full overflow-hidden text-left lg:h-full lg:min-h-[460px]" aria-label={`Open Ignite ${edition.year} photo gallery`} onClick={() => setGalleryOpen(true)}>
              <Picture src={eventImage(photo)} alt={photos[photo - 1]} className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute top-4 left-4 bg-[#221b20] px-3 py-2 text-sm font-bold sm:top-6 sm:left-6">EDITION {edition.number}</span>
              <span className="absolute bottom-16 left-3 inline-flex min-h-11 items-center gap-2 bg-[#221b20] px-3 text-sm font-bold sm:bottom-6 sm:left-6"><Icon name="image" /> View full-screen gallery</span>
            </button>
            <div className="absolute bottom-3 left-3 sm:right-6 sm:bottom-6 sm:left-auto">
              <PhotoPicker count={edition.gallery.length} slide={slide} onPick={setSlide} />
            </div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9 xl:p-12">
            <p className="flex items-center gap-2 text-sm font-bold tracking-[0.16em] text-rose uppercase" aria-live="polite"><Cravate className="shrink-0" /> Ignite {edition.year} · Archive preview</p>
            <h3 className={`${heading} mt-3 text-4xl leading-tight xl:text-5xl`}>{edition.title}</h3>
            <p className="mt-4 text-base leading-relaxed text-[#e1d8dd]">{edition.description}</p>
            <div className="mt-6 divide-y divide-white/15 border-y border-white/15">
              {([['Highlights', edition.highlights], ['Participating companies', edition.companies], ['Partners', edition.partners], ['Speakers', edition.speakers]] as const).map(([label, items]) => <details key={label} open={label === 'Highlights'} className="group">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 py-2 text-sm font-bold marker:content-none [&::-webkit-details-marker]:hidden">{label}<span className="text-lg leading-none text-rose group-open:hidden">+</span><span className="hidden text-lg leading-none text-rose group-open:inline">−</span></summary>
                <p className="pb-3 text-sm leading-relaxed text-[#e1d8dd]">{items.join(' · ')}</p>
              </details>)}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 px-4 py-2 sm:px-6" aria-label="Move between editions">
          {[-1, 1].map((direction) => {
            const adjacent = editions[selected + direction]
            return adjacent ? <button key={direction} type="button" onClick={() => {
              selectEdition(selected + direction)
              editionPanel.current?.focus({ preventScroll: true })
              editionPanel.current?.scrollIntoView({ block: 'start' })
            }} className={`flex min-h-11 items-center gap-2 px-2 text-sm font-bold text-white transition-colors hover:text-rose ${direction === 1 ? 'ml-auto' : ''}`}>
              {direction < 0 && <Icon name="previous" />} {direction < 0 ? 'Previous' : 'Next'}: {adjacent.year} {direction > 0 && <Icon name="next" />}
            </button> : null
          })}
        </div>
        </article>
        <Timeline selected={selected} onSelect={selectEdition} />
        <p className="mt-4 text-sm text-muted">Sample archive and illustrative photography. Edition information will be updated with official records.</p>
      </section>

      <section id="events" aria-labelledby="events-heading" className="border-y border-[#e6dfe2] bg-white">
        <div className={`${shell} py-16 lg:py-23`}>
          <Kicker>02 / Beyond Ignite</Kicker>
          <h2 id="events-heading" className={`${heading} mt-3 text-5xl sm:text-6xl`}>Our Events</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">Workshops, founder conversations, and networking sessions bring entrepreneurship into everyday campus life. Sample programming is shown below.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => <article key={event.title} className="group overflow-hidden border border-[#e6dfe2] bg-paper">
              <div className="relative aspect-[1.65] overflow-hidden"><Picture src={eventImage(event.photo)} alt={photos[event.photo - 1]} className="h-full w-full transition-transform duration-500 group-hover:scale-105" /><span className="absolute bottom-3 left-3 bg-[#221b20] px-3 py-1.5 text-sm font-semibold text-white">{event.type}</span></div>
              <div className="p-5 sm:p-6"><p className="text-sm font-bold text-wine">{event.date}</p><h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight">{event.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{event.text}</p></div>
            </article>)}
          </div>
        </div>
      </section>

      <section id="team" aria-labelledby="team-heading" className={`${shell} py-16 lg:py-23`}>
        <Kicker>03 / The people behind EBEC</Kicker>
        <h2 id="team-heading" className={`${heading} mt-3 text-5xl sm:text-6xl`}>Core Team</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">The students who lead the club and bring its programs to life. Names and portraits are placeholders pending the official team roster.</p>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-6 lg:grid-cols-4">
          {roles.map((role, index) => <article key={role}>
            <div className="aspect-[4/4.5] overflow-hidden bg-[#e5dedf]"><Picture src={asset(`team-${index + 1}`)} alt="" className="h-full w-full object-[center_42%]" /></div>
            <h3 className="mt-4 font-display text-lg font-extrabold tracking-tight sm:text-xl">Name to be added</h3>
            <p className="mt-1 text-sm font-semibold text-wine">{role}</p>
          </article>)}
        </div>
      </section>

      <section id="about" aria-labelledby="about-heading" className="bg-[#f0e9ec]">
        <div className={`${shell} grid gap-9 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-23`}>
          <div><Kicker>04 / About us</Kicker><h2 id="about-heading" className={`${heading} mt-4 max-w-lg text-5xl leading-[1.04] sm:text-6xl`}>A place to start building<span className="text-wine">.</span></h2><p className="mt-5 max-w-md text-base leading-relaxed text-muted">EBEC is the student business and entrepreneurship club at Algeria’s National Higher School of Artificial Intelligence (ENSIA). We give technically minded students a place to explore business, meet collaborators, and learn by doing.</p><a className="mt-4 inline-flex min-h-11 items-center font-bold text-wine underline underline-offset-4 hover:text-ink" href="https://www.ensia.edu.dz/" target="_blank" rel="noreferrer">Visit ENSIA</a></div>
          <div className="divide-y divide-[#cfc1c8] border-y border-[#cfc1c8]">
            {[['Mission', 'Give students practical opportunities to learn about business and take their first steps as entrepreneurs.'], ['Vision', 'Build a lasting connection between ENSIA’s technical talent and Algeria’s entrepreneurial community.'], ['Values', 'Initiative, integrity, and collaboration. We take responsibility for our work and share what we learn along the way.']].map(([label, text], i) => <div key={label} className="grid grid-cols-[auto_1fr] gap-5 py-5"><span className="pt-1 text-sm font-bold text-wine">0{i + 1}</span><div><h3 className="font-display text-xl font-extrabold">{label}</h3><p className="mt-1 text-base leading-relaxed text-muted">{text}</p></div></div>)}
          </div>
        </div>
      </section>
    </main>

    <footer id="contact" className="bg-[#151316] text-white">
      <div className={`${shell} grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr] lg:py-15`}>
        <div><Brand /><p className="mt-4 max-w-xs text-sm leading-relaxed text-[#d9d0d4]">ENSIA Business &amp; Entrepreneurship Club<br />National Higher School of Artificial Intelligence<br />Sidi Abdellah, Algiers, Algeria</p></div>
        <div><h2 className="font-display text-lg font-extrabold">Explore</h2><div className="mt-1 flex flex-col items-start">{navigation.slice(1).map(([label, id]) => <a key={id} href={`#${id}`} className="flex min-h-11 items-center text-sm text-[#e7dce1] hover:text-rose">{label}</a>)}</div></div>
        <div><h2 className="font-display text-lg font-extrabold">Get in touch</h2><p className="mt-3 text-sm text-[#d9d0d4]">Club email to be confirmed.</p><a className="inline-flex min-h-11 items-center text-sm font-bold text-[#e7dce1] hover:text-rose" href="https://www.ensia.edu.dz/" target="_blank" rel="noreferrer">ENSIA website</a><div className="flex flex-wrap gap-x-5">{[['Search LinkedIn', 'https://www.linkedin.com/search/results/all/?keywords=EBEC%20ENSIA'], ['Search Facebook', 'https://www.facebook.com/search/top?q=EBEC%20ENSIA']].map(([label, url]) => <a key={label} href={url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-rose hover:underline">{label}</a>)}</div></div>
      </div>
      <div className="border-t border-white/15"><div className={`${shell} flex flex-wrap items-center justify-between gap-x-6 py-2 text-sm text-[#d9d0d4]`}><p>© {new Date().getFullYear()} EBEC · ENSIA</p><a href="#home" className="inline-flex min-h-11 items-center hover:text-rose">Back to top</a></div></div>
    </footer>

    <dialog ref={dialog} aria-labelledby="gallery-title" onClose={() => setGalleryOpen(false)} onKeyDown={(e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); changeSlide(e.key === 'ArrowRight' ? 1 : -1) }
    }} className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-auto bg-[#151316] text-white open:flex open:flex-col">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/15 px-5 py-3 sm:px-8"><h2 id="gallery-title" className="flex items-center gap-2 font-display text-lg font-extrabold"><Cravate className="text-rose" /> Ignite {edition.year} · Photo gallery</h2><button type="button" autoFocus aria-label="Close gallery" className={iconButton} onClick={() => dialog.current?.close()}><Icon name="close" /></button></div>
      <div className="relative min-h-32 flex-1">
        <Picture key={photo} src={eventImage(photo)} alt={photos[photo - 1]} className="absolute inset-0 h-full w-full object-contain motion-safe:animate-edition-reveal" />
      </div>
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-white/15 px-5 py-3 sm:px-8"><p className="text-sm" aria-live="polite">{slide + 1} / {edition.gallery.length} · {photos[photo - 1]}</p><PhotoPicker count={edition.gallery.length} slide={slide} onPick={setSlide} /></div>
    </dialog>
  </>
}
