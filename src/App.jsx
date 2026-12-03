import React, { useState, useRef, useEffect } from 'react'
import { NavLink, Link, Routes, Route, useLocation, useParams } from 'react-router-dom'
import {
  Leaf, ShieldCheck, Sprout, Recycle, Users, Home as HomeIcon, Sun, Flower2, Apple, Trees, Cross, LayoutGrid,
  Target, Handshake, Phone, MessageCircle, Mail, MapPin, ChevronLeft, ChevronRight, ArrowRight,
  ArrowUpRight, Menu, X, Star, Instagram, Youtube, Facebook, Award, Package, ZoomIn,
  Clock, Calendar, ArrowLeft, CheckCircle2, ExternalLink, Sparkles, BookOpen
} from 'lucide-react'
import { INFO, CATEGORIES, PLANTS, GALLERY, REVIEWS, BLOGS } from './data.js'
import { BLOG_STORIES } from './blogData.js'
import { PLANTS_FROM_DIR } from './plantsManifest.js'

const img = (f) => f.startsWith('http') ? f : ('/img/' + f.replace(/^\.?\/?(img\/)?/, ''))
const wa = (msg = 'Hello! I would like to know more about your plants.') =>
  `https://wa.me/${INFO.whatsapp}?text=${encodeURIComponent(msg)}`

/* ── Official WhatsApp Icon ───────────────────────────────── */
function WhatsAppIcon({ size = 24, className = '', color = 'currentColor', style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
      aria-hidden="true"
    >
      <path d="M17.507 14.307l-.009.075c-.238-.12-1.406-.694-1.624-.774-.219-.079-.378-.119-.538.12-.159.238-.616.774-.755.933-.139.159-.278.179-.516.059-.239-.12-1.008-.372-1.92-1.185-.709-.633-1.188-1.415-1.327-1.654-.139-.238-.015-.367.105-.486.108-.107.239-.278.358-.417.119-.139.159-.238.239-.398.079-.159.04-.298-.02-.417-.06-.12-.537-1.294-.736-1.772-.194-.467-.393-.404-.538-.411l-.459-.008c-.159 0-.418.06-.637.298-.219.239-.836.816-.836 1.99 0 1.174.856 2.308.975 2.468.12.159 1.684 2.571 4.079 3.604.57.246 1.015.393 1.363.504.572.182 1.093.156 1.505.095.459-.068 1.407-.575 1.606-1.132.198-.558.198-1.036.139-1.133-.06-.098-.219-.159-.458-.278zM12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.84.5 3.56 1.38 5.04L2 22.08l5.22-1.37c1.42.78 3.04 1.22 4.82 1.22 5.53 0 10.02-4.49 10.02-10.02C22.06 6.49 17.57 2 12.04 2zm0 18.25c-1.58 0-3.05-.44-4.32-1.2l-.31-.18-3.21.84.86-3.13-.2-.32c-.85-1.34-1.3-2.91-1.3-4.54 0-4.55 3.7-8.25 8.27-8.25 4.56 0 8.27 3.7 8.27 8.25 0 4.56-3.71 8.26-8.26 8.26z" />
    </svg>
  )
}
const CAT_ICON = {
  'All Plants': LayoutGrid, Indoor: HomeIcon, Outdoor: Sun,
  Flowering: Flower2, Fruit: Apple, Ornamental: Trees, Medicinal: Cross
}
const NAV = [['/', 'Home'], ['/about', 'About'], ['/plants', 'All Plants'], ['/gallery', 'Gallery'], ['/blogs', 'Blogs'], ['/contact', 'Contact']]

/* ── Category Icons & Filter Config for All Plants ────────── */
const ALL_PLANTS_CATS = [
  { label: 'All Plants', icon: Leaf },
  { label: 'Flowering Plants', icon: Flower2 },
  { label: 'Indoor Plants', icon: HomeIcon },
  { label: 'Outdoor Plants', icon: Trees },
  { label: 'Foliage Plants', icon: Sprout },
]

const PLANT_BOTANICAL_MAP = {
  'Alternanthera': 'Alternanthera ficoidea',
  'Amazon Blue': 'Otacanthus caeruleus',
  'Blue Daze': 'Evolvulus glomeratus',
  'Chinese Violet': 'Asystasia gangetica',
  'Coleus': 'Coleus scutellarioides',
  'Copperleaf': 'Acalypha wilkesiana',
  'Globe Amaranth': 'Gomphrena globosa',
  'Lantana': 'Lantana camara',
  'Moss Rose': 'Portulaca grandiflora',
  'Portulaca': 'Portulaca umbraticola',
  'Purple Perilla': 'Strobilanthes alternata',
  'Ti Plant': 'Cordyline fruticosa',
  'Variegated Chinese Violet': "Asystasia gangetica 'Variegata'",
  'White Buttercup': 'Turnera subulata',
  'White Mexican Petunia': 'Ruellia simplex',
  'Yellow Alder': 'Turnera ulmifolia',
}

const PLANT_CATEGORY_MAP = {
  'Alternanthera': ['Foliage Plants', 'Outdoor Plants'],
  'Amazon Blue': ['Flowering Plants', 'Outdoor Plants'],
  'Blue Daze': ['Flowering Plants', 'Outdoor Plants'],
  'Chinese Violet': ['Flowering Plants', 'Foliage Plants'],
  'Coleus': ['Foliage Plants', 'Indoor Plants', 'Outdoor Plants'],
  'Copperleaf': ['Foliage Plants', 'Outdoor Plants'],
  'Globe Amaranth': ['Flowering Plants', 'Outdoor Plants'],
  'Lantana': ['Flowering Plants', 'Outdoor Plants'],
  'Moss Rose': ['Flowering Plants', 'Outdoor Plants'],
  'Portulaca': ['Flowering Plants', 'Outdoor Plants'],
  'Purple Perilla': ['Foliage Plants', 'Outdoor Plants'],
  'Ti Plant': ['Foliage Plants', 'Indoor Plants', 'Outdoor Plants'],
  'Variegated Chinese Violet': ['Foliage Plants', 'Flowering Plants'],
  'White Buttercup': ['Flowering Plants', 'Outdoor Plants'],
  'White Mexican Petunia': ['Flowering Plants', 'Outdoor Plants'],
  'Yellow Alder': ['Flowering Plants', 'Outdoor Plants'],
}

/* ── Header ─────────────────────────────────────────────── */
function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])
  return (
    <header className="nav">
      <Link to="/" className="brand"><img src={img('logo.png')} alt="Sri Shivahari Ayyappa Nursery logo" /></Link>
      <nav className={open ? 'links open' : 'links'}>
        {NAV.map(([to, l]) => <NavLink key={to} to={to} end={to === '/'}>{l}</NavLink>)}
      </nav>
      <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </header>
  )
}

/* ── Shared heading ──────────────────────────────────────── */
const Heading = ({ eyebrow, title, sub, light }) => (
  <div className={'heading' + (light ? ' on-cream' : '')}>
    <span className="eyebrow rv">{eyebrow}</span>
    <h2 className="rv" style={{ animationDelay: '.1s' }}>{title}</h2>
    {sub && <p className="rv" style={{ animationDelay: '.2s' }}>{sub}</p>}
  </div>
)

function PageHead({ eyebrow, title, sub }) {
  return (
    <section className="pagehead">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{sub}</p>
    </section>
  )
}

/* ── Hero carousel ───────────────────────────────────────── */
const HERO_SLIDES = [
  { bg: 'hero.jpg', noOverlay: false },
  { bg: 'banner2.jpg', noOverlay: true },
]

function Hero() {
  const [active, setActive] = useState(0)
  const total = HERO_SLIDES.length

  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % total), 5000)
    return () => clearTimeout(t)
  }, [active, total])

  const prev = () => setActive((a) => (a - 1 + total) % total)
  const next = () => setActive((a) => (a + 1) % total)

  return (
    <div className="hero-carousel">
      {HERO_SLIDES.map((s, i) => (
        <section
          key={i}
          className={'hero' + (i === active ? ' active' : '') + (s.noOverlay ? ' no-overlay' : '')}
          style={!s.noOverlay ? { backgroundImage: `url(${img(s.bg)})` } : undefined}
          aria-hidden={i !== active}
        >
          {s.noOverlay ? (
            <div className="hero-banner-wrap">
              <div className="hero-banner-card">
                <img
                  src={img(s.bg)}
                  alt="Sri Shivahari Ayyappa Nursery Banner"
                  className="hero-banner-img"
                  loading="eager"
                />
                <div className="btns hero-banner-btns">
                  <Link to="/plants" className="btn primary">Explore Our Plants <ArrowRight size={16} /></Link>
                  <a href={wa()} target="_blank" rel="noreferrer" className="btn ghost">
                    <WhatsAppIcon size={18} /> Enquire on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="hero-in">
              <span className="eyebrow hero-anim-1">Welcome to</span>
              <h1 className="hero-anim-2">Sri Shivahari Ayyappa Nursery</h1>
              <p className="tag hero-anim-3">Growing Nature. Rooted in Care.</p>
              <p className="lead hero-anim-4">A trusted plant nursery offering a wide variety of healthy, vibrant and sustainable plants for your home, garden and landscape.</p>
              <div className="btns hero-anim-5">
                <Link to="/plants" className="btn primary">Explore Our Plants <ArrowRight size={16} /></Link>
                <a href={wa()} target="_blank" rel="noreferrer" className="btn ghost">
                  <WhatsAppIcon size={18} /> Enquire on WhatsApp
                </a>
              </div>
            </div>
          )}
        </section>
      ))}

      <button className="hero-arrow hero-prev" onClick={prev} aria-label="Previous Slide">
        <ChevronLeft size={24} />
      </button>
      <button className="hero-arrow hero-next" onClick={next} aria-label="Next Slide">
        <ChevronRight size={24} />
      </button>

      <div className="carousel-dots">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            className={i === active ? 'dot on' : 'dot'}
            aria-label={`Slide ${i + 1}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  )
}

/* ── Features strip ─────────────────────────────────────── */
const FEATURES = [
  [Leaf, '1000+', 'Plant Varieties'],
  [ShieldCheck, 'Healthy Plants', 'Nursery Grown'],
  [Sprout, 'Expert Guidance', 'Plant Care & Setup'],
  [Recycle, 'Eco Friendly', 'Greener Tomorrow'],
  [Users, '10,000+', 'Happy Plant Lovers'],
]
function Features() {
  const ref = useReveal()
  return (
    <section className="cream strip" ref={ref}>
      <div className="wrap feat">
        {FEATURES.map(([I, a, b], i) => (
          <div key={a} className="feat-i rv-s" style={{ animationDelay: `${i * 0.1}s` }}>
            <I size={34} strokeWidth={1.5} /><strong>{a}</strong><span>{b}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── About ───────────────────────────────────────────────── */
function About() {
  const ref = useReveal()
  return (
    <section className="cream about" ref={ref}>
      <div className="wrap about-g">
        <div className="blob rv-l"><img src={img('about.jpg')} alt="Our nursery walkway" /></div>
        <div className="rv-r">
          <span className="eyebrow gold">About Us</span>
          <h2 className="dark">Rooted in <em>Nature</em></h2>
          <p>Sri Shivahari Ayyappa Nursery is a passion-driven plant nursery dedicated to bringing nature closer to people through healthy, high-quality and diverse plants.</p>
          <div className="mv">
            <div>
              <Target size={40} strokeWidth={1.4} />
              <div><h4>Our Mission</h4><p>To create greener, healthier living spaces through quality plants and guidance.</p></div>
            </div>
            <div>
              <Sprout size={40} strokeWidth={1.4} />
              <div><h4>Our Vision</h4><p>To be a trusted name in plant cultivation and green solutions for every home and community.</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Plant card & Plants section ─────────────────────────── */
function PlantCard({ p, delay = 0 }) {
  const catName = (PLANT_CATEGORY_MAP[p.name] || ['Outdoor Plants'])[0]
  return (
    <a
      className="pcard rv-s"
      style={{ animationDelay: `${delay}s` }}
      href={wa(`Hello! I'm interested in ${p.name}. Is it available?`)}
      target="_blank"
      rel="noreferrer"
      aria-label={`Inquire about ${p.name} on WhatsApp`}
    >
      <img src={p.src} alt={p.name} loading="lazy" />
      <div>
        <div>
          <strong>{p.name}</strong>
          <span>{catName}</span>
        </div>
        <i><ArrowRight size={14} /></i>
      </div>
    </a>
  )
}

function Plants({ limit = 5 }) {
  const ref = useReveal()
  const [cat, setCat] = useState('All Plants')
  const allPlants = PLANTS_FROM_DIR
  let list = cat === 'All Plants'
    ? allPlants
    : allPlants.filter((p) => {
      const cats = PLANT_CATEGORY_MAP[p.name] || []
      return cats.includes(cat)
    })
  if (limit && cat === 'All Plants') list = list.slice(0, limit)
  return (
    <section className="dark-sec" ref={ref}>
      <div className="wrap">
        <div className="plants-top rv">
          <Heading
            eyebrow="OUR PLANTS"
            title="Explore Our Plant Collection 🌿"
            sub="A wide variety of healthy, high-quality plants for your home, garden and landscape."
          />
          <div className="chips rv" style={{ animationDelay: '.25s' }}>
            {ALL_PLANTS_CATS.map(({ label, icon: Icon }) => (
              <button
                key={label}
                className={label === cat ? 'on' : ''}
                onClick={() => setCat(label)}
                type="button"
              >
                <Icon size={20} strokeWidth={1.5} />
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="pgrid">
          {list.map((p, i) => (
            <PlantCard key={p.name} p={p} delay={i * 0.08} />
          ))}
        </div>
        {list.length === 0 && (
          <p className="empty">No plants in this category yet. Ask us on WhatsApp!</p>
        )}
        {limit && (
          <div className="center rv" style={{ animationDelay: '.3s' }}>
            <Link to="/plants" className="btn primary">
              View All Plants <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

/* ── Numbers ─────────────────────────────────────────────── */
const NUMS = [
  [Leaf, '1000+', 'Plant Varieties'],
  [Users, '10,000+', 'Happy Customers'],
  [Award, '35+', 'Years of Experience'],
  [Sprout, '10,00,000+', 'Plants Nurtured'],
  [MapPin, '1', 'Nursery Location'],
]
function Numbers() {
  const ref = useReveal()
  return (
    <section className="cream strip" ref={ref}>
      <div className="wrap nums">
        <div className="nums-t rv"><span className="eyebrow gold">Our Growth</span><h3>In Numbers</h3></div>
        {NUMS.map(([I, a, b], i) => (
          <div key={b} className="num rv-s" style={{ animationDelay: `${i * 0.1}s` }}>
            <I size={30} strokeWidth={1.5} /><strong>{a}</strong><span>{b}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── Values ──────────────────────────────────────────────── */
const VALUES = [
  [Sprout, 'Quality First', 'Healthy, well-nurtured plants always.'],
  [Handshake, 'Customer Care', 'Guidance and support at every step.'],
  [Recycle, 'Sustainability', 'Promoting a greener and healthier planet.'],
  [Package, 'Passion for Plants', 'A genuine love for nature and greenery.'],
]
function Values() {
  const ref = useReveal()
  return (
    <section className="dark-sec" ref={ref}>
      <div className="wrap values">
        <Heading eyebrow="Our Values" title="What Drives Us" sub="The principles that guide everything we do at our nursery." />
        <div className="vgrid">
          {VALUES.map(([I, a, b], i) => (
            <div key={a} className="vcard rv-s" style={{ animationDelay: `${i * 0.12}s` }}>
              <I size={34} strokeWidth={1.4} /><strong>{a}</strong><span>{b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Reviews ─────────────────────────────────────────────── */
function Reviews() {
  const scrollRef = useRef(null)
  const revealRef = useReveal()
  const go = (d) => scrollRef.current.scrollBy({ left: d * scrollRef.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <section className="cream reviews" ref={revealRef}>
      <div className="wrap rev-g">
        <Heading light eyebrow="Our Customers" title="Loved by Plant Enthusiasts" sub="Here's what our customers say about their experience with us." />
        <div className="rev-w">
          <button className="arrow" aria-label="Previous" onClick={() => go(-1)}><ChevronLeft /></button>
          <div className="rev-row" ref={scrollRef}>
            {REVIEWS.map((r, i) => (
              <figure key={r.n} className="rcard rv-s" style={{ animationDelay: `${i * 0.1}s` }}>
                <figcaption>
                  <span className="av">{r.n[0]}</span>
                  <div>
                    <b>{r.n}</b>
                    <div className="stars">{[...Array(5)].map((_, i) => <Star key={i} size={13} fill="currentColor" />)}</div>
                  </div>
                </figcaption>
                <blockquote>"{r.t}"</blockquote>
              </figure>
            ))}
          </div>
          <button className="arrow" aria-label="Next" onClick={() => go(1)}><ChevronRight /></button>
        </div>
      </div>
    </section>
  )
}

/* ── Contact ─────────────────────────────────────────────── */
function Contact() {
  const ref = useReveal()
  const [f, setF] = useState({ name: '', phone: '', email: '', msg: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    window.open(wa(`Name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nMessage: ${f.msg}`), '_blank')
  }
  const rows = [
    [Phone, INFO.phone, `tel:${INFO.phone.replace(/\s/g, '')}`],
    [WhatsAppIcon, INFO.phone, wa()],
    [Mail, INFO.email, `mailto:${INFO.email}`],
    [MapPin, INFO.address, `https://maps.google.com/?q=${encodeURIComponent(INFO.mapQuery)}`],
  ]
  return (
    <section className="dark-sec contact" ref={ref}>
      <div className="wrap contact-g">
        <Heading eyebrow="Get in Touch" title="Contact Us" sub="Have a question, need plant suggestions, or want to visit our nursery? We're here to help!" />
        <ul className="clist">
          {rows.map(([I, t, h], i) => (
            <li key={i} className="rv" style={{ animationDelay: `${i * 0.1}s` }}><I size={22} /><a href={h} target="_blank" rel="noreferrer">{t}</a></li>
          ))}
        </ul>
        <form onSubmit={submit} className="rv-r" style={{ animationDelay: '.15s' }}>
          <div className="two">
            <input required placeholder="Your Name *" value={f.name} onChange={set('name')} />
            <input required type="tel" placeholder="Your Phone *" value={f.phone} onChange={set('phone')} />
          </div>
          <input type="email" placeholder="Your Email" value={f.email} onChange={set('email')} />
          <textarea required rows="4" placeholder="Your Message *" value={f.msg} onChange={set('msg')} />
          <button className="btn primary" type="submit">Send Message <ArrowRight size={16} /></button>
        </form>
      </div>
    </section>
  )
}

/* ── Footer ──────────────────────────────────────────────── */
function Footer() {
  const USEFUL = [
    ['/terms', 'Terms & Conditions'],
    ['/privacy', 'Privacy Policy'],
    ['/disclaimer', 'Disclaimer'],
  ]
  const CONTACTS = [
    { icon: Phone, text: '+91 94413 86472', href: 'tel:+919441386472' },
    { icon: WhatsAppIcon, text: '+91 99633 33672', href: 'https://wa.me/919963333672' },
    { icon: Phone, text: INFO.phoneAlt, href: `tel:${INFO.phoneAlt.replace(/\s/g, '')}` },
    { icon: MapPin, text: 'Kadiyam, Rajahmundry,\nAndhra Pradesh', href: 'https://maps.google.com/?q=Kadiyam+Rajahmundry+Andhra+Pradesh' },
  ]
  return (
    <footer className="ft">
      {/* decorative leaf right */}
      <span className="ft-deco" aria-hidden="true">🌿</span>
      <div className="wrap ft-grid">
        {/* Col 1: Brand */}
        <div className="ft-brand">
          <Link to="/"><img src={img('logo.png')} alt="Sri Shivahari Ayyappa Nursery" className="ft-logo" /></Link>
          <p className="ft-tagline">Growing Nature.<br />Rooted in Care.</p>
          <div className="ft-soc">
            <a href={INFO.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer"><Instagram size={18} /></a>
            {INFO.youtube && INFO.youtube !== '#' && (
              <a href={INFO.youtube} aria-label="YouTube" target="_blank" rel="noopener noreferrer"><Youtube size={18} /></a>
            )}
            <a href={INFO.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer"><Facebook size={18} /></a>
          </div>
        </div>
        {/* Col 2: Quick Links */}
        <div className="ft-col">
          <h4 className="ft-heading">Quick Links</h4>
          <ul>{NAV.map(([to, l]) => (
            <li key={to}><Link to={to}><ArrowRight size={13} />{l}</Link></li>
          ))}</ul>
        </div>
        {/* Col 3: Useful Links */}
        <div className="ft-col">
          <h4 className="ft-heading">Useful Links</h4>
          <ul>{USEFUL.map(([to, l]) => (
            <li key={to}><Link to={to}><ArrowRight size={13} />{l}</Link></li>
          ))}</ul>
        </div>
        {/* Col 4: Get in Touch */}
        <div className="ft-col">
          <h4 className="ft-heading">Get in Touch</h4>
          <ul className="ft-contact">
            {CONTACTS.map(({ icon: I, text, href }, i) => (
              <li key={i}>
                <a href={href} target="_blank" rel="noreferrer">
                  <I size={16} />
                  <span>{text.split('\n').map((l, j) => <span key={j}>{l}<br /></span>)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* Bottom bar */}
      <div className="wrap ft-copy">
        <span>© 2026 Sri Shivahari Ayyappa Nursery. All Rights Reserved.</span>
        <em>Growing Nature. Rooted in Care. 🌿</em>
      </div>
    </footer>
  )
}

/* ── Legal Pages ─────────────────────────────────────────── */
function LegalPage({ title, eyebrow, children }) {
  return (
    <div>
      <div className="legal-hero cream">
        <div className="wrap legal-top">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
        </div>
      </div>
      <section className="cream" style={{ padding: '48px 0 72px' }}>
        <div className="wrap legal-body">
          {children}
        </div>
      </section>
    </div>
  )
}

function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" eyebrow="Legal">
      <p className="legal-updated">Last updated: January 2026</p>
      <h2>1. Acceptance of Terms</h2>
      <p>By accessing and using the Sri Shivahari Ayyappa Nursery website, you accept and agree to be bound by these Terms and Conditions. If you do not agree, please do not use our website or services.</p>
      <h2>2. Products & Services</h2>
      <p>We offer a wide variety of plants, saplings, and nursery-related products. All product descriptions, pricing, and availability are subject to change without prior notice. We reserve the right to limit quantities and refuse service at our discretion.</p>
      <h2>3. Orders & Payments</h2>
      <p>All inquiries and orders initiated through our website are routed via WhatsApp for confirmation. Prices are discussed and confirmed directly with our team. We accept standard payment methods as communicated during order confirmation.</p>
      <h2>4. Delivery & Care</h2>
      <p>Delivery availability and timelines depend on location and stock. We take utmost care in packaging plants, but we are not liable for damage caused during transit beyond our control. Customer must follow care instructions provided at time of purchase.</p>
      <h2>5. Returns & Refunds</h2>
      <p>Plants are living organisms; we do not accept returns due to natural health variation after delivery. If a plant is delivered in a damaged or dead condition due to our error, please contact us within 24 hours with photographic evidence for resolution.</p>
      <h2>6. Intellectual Property</h2>
      <p>All content on this website including text, images, logos, and graphics are the property of Sri Shivahari Ayyappa Nursery. Unauthorized reproduction or use is strictly prohibited.</p>
      <h2>7. Limitation of Liability</h2>
      <p>Sri Shivahari Ayyappa Nursery shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or products beyond the value of the product purchased.</p>
      <h2>8. Governing Law</h2>
      <p>These terms are governed by the laws of Andhra Pradesh, India. Any disputes shall be subject to the jurisdiction of courts in Rajahmundry.</p>
      <h2>9. Contact Us</h2>
      <p>For any queries regarding these terms, please contact us at <a href="https://wa.me/919963333672">+91 99633 33672</a> or visit us at Kadiyam, Rajahmundry, Andhra Pradesh.</p>
    </LegalPage>
  )
}

function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" eyebrow="Legal">
      <p className="legal-updated">Last updated: January 2026</p>
      <h2>1. Information We Collect</h2>
      <p>When you contact us or submit our inquiry form, we may collect your name, phone number, email address, and message content. This information is used solely to respond to your inquiry and improve our service.</p>
      <h2>2. How We Use Your Information</h2>
      <p>Your personal information is used to: respond to your enquiries; process orders and deliveries; send updates about new plants, offers, or nursery events (only if you opt in); and improve our website and customer experience.</p>
      <h2>3. WhatsApp Communication</h2>
      <p>Our contact form directs inquiries to our WhatsApp number (+91 99633 33672). By submitting the form, you consent to being contacted on WhatsApp. We do not share your WhatsApp number with third parties.</p>
      <h2>4. Data Sharing</h2>
      <p>We do not sell, trade, or rent your personal information to third parties. We may share data with delivery partners strictly for the purpose of fulfilling your order.</p>
      <h2>5. Data Security</h2>
      <p>We implement reasonable security measures to protect your personal information. However, no transmission over the internet is 100% secure, and we cannot guarantee absolute security.</p>
      <h2>6. Cookies</h2>
      <p>Our website may use basic cookies to enhance your browsing experience. You may disable cookies through your browser settings, though this may affect certain website features.</p>
      <h2>7. Third-Party Links</h2>
      <p>Our website may contain links to third-party websites (e.g., Google Maps, WhatsApp). We are not responsible for the privacy practices or content of those sites.</p>
      <h2>8. Children's Privacy</h2>
      <p>Our website is not directed at children under 13 years of age. We do not knowingly collect personal information from children.</p>
      <h2>9. Changes to This Policy</h2>
      <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated date. Continued use of our website constitutes acceptance of the revised policy.</p>
      <h2>10. Contact Us</h2>
      <p>For privacy-related concerns, contact us at <a href="https://wa.me/919963333672">+91 99633 33672</a> or visit us at Kadiyam, Rajahmundry, Andhra Pradesh.</p>
    </LegalPage>
  )
}

function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer" eyebrow="Legal">
      <p className="legal-updated">Last updated: January 2026</p>
      <h2>1. General Disclaimer</h2>
      <p>The information provided on the Sri Shivahari Ayyappa Nursery website is for general informational purposes only. While we strive to keep information accurate and up to date, we make no representations or warranties of any kind, express or implied, about the completeness or accuracy of the information.</p>
      <h2>2. Plant Care Information</h2>
      <p>Plant care tips and growing guides provided on our website are general recommendations. Individual results may vary depending on climate, soil conditions, water quality, and other environmental factors. We recommend consulting our nursery experts for personalised guidance.</p>
      <h2>3. Pricing Disclaimer</h2>
      <p>Prices displayed or discussed are indicative and subject to change based on seasonal availability, plant size, and market conditions. Final pricing is confirmed at the time of order through direct communication with our team.</p>
      <h2>4. External Links</h2>
      <p>Our website may contain links to external websites for your convenience. These links do not imply endorsement of the linked site. We have no control over the nature, content, and availability of those sites.</p>
      <h2>5. No Professional Advice</h2>
      <p>Content on this website does not constitute professional horticultural, agricultural, or medical advice. For specific plant-related health or agricultural guidance, please consult a qualified expert.</p>
      <h2>6. Availability</h2>
      <p>Plant availability is subject to stock and seasonal conditions. Listing of a plant on our website does not guarantee its availability at time of purchase. We will communicate availability during order confirmation.</p>
      <h2>7. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, Sri Shivahari Ayyappa Nursery shall not be liable for any loss or damage arising from the use of information on this website or from the purchase and use of plants and products.</p>
      <h2>8. Contact</h2>
      <p>For questions about this disclaimer, reach us at <a href="https://wa.me/919963333672">+91 99633 33672</a> or visit Kadiyam, Rajahmundry, Andhra Pradesh.</p>
    </LegalPage>
  )
}

/* ── Pages ───────────────────────────────────────────────── */
const Home = () => <><Hero /><Features /><About /><Plants limit={5} /><Numbers /><Values /><Reviews /><Contact /></>

/* ── Scroll-reveal hook ──────────────────────────────────── */
function useReveal(deps = []) {
  const ref = useRef(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const els = root.querySelectorAll('.rv,.rv-l,.rv-r,.rv-s')
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) }
      })
    }, { threshold: 0.05, rootMargin: '60px 0px 60px 0px' })
    els.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight + 80 && rect.bottom > -80) {
        el.classList.add('in')
      } else {
        obs.observe(el)
      }
    })
    return () => obs.disconnect()
  }, deps)
  return ref
}

/* ── About page – new sections ───────────────────────────── */
function AboutHero() {
  const ref = useReveal()
  return (
    <section className="ap-hero cream" ref={ref}>
      {/* decorative corner leaves */}
      <span className="ap-leaf ap-leaf-tl" aria-hidden="true">🌿</span>
      <span className="ap-leaf ap-leaf-tr" aria-hidden="true">🍃</span>
      <div className="wrap ap-hero-g">
        <div className="ap-blob rv-s">
          <img src={img('about2.jpg')} alt="Sri Shivahari Ayyappa Nursery greenhouse" />
        </div>
        <div className="ap-text">
          <span className="eyebrow gold rv">About Us</span>
          <h2 className="ap-h2 rv" style={{ animationDelay: '.1s' }}>Rooted in <em>Nature</em></h2>
          <p className="rv" style={{ animationDelay: '.2s' }}>
            Sri Shivahari Ayyappa Nursery is a passion-driven plant nursery dedicated to bringing nature closer to people through healthy, high-quality and diverse plants.
          </p>
          <div className="ap-mv">
            <div className="ap-mv-card rv" style={{ animationDelay: '.3s' }}>
              <div className="ap-mv-icon"><Target size={26} strokeWidth={1.5} /></div>
              <div>
                <h4>Our Mission</h4>
                <p>To create greener, healthier living spaces through quality plants and guidance.</p>
              </div>
            </div>
            <div className="ap-mv-card rv" style={{ animationDelay: '.42s' }}>
              <div className="ap-mv-icon"><Sprout size={26} strokeWidth={1.5} /></div>
              <div>
                <h4>Our Vision</h4>
                <p>To be a trusted name in plant cultivation and green solutions for every home and community.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function AboutNumbers() {
  const ref = useReveal()
  const STATS = [
    [Leaf, '1000+', 'Plant Varieties'],
    [Users, '10,000+', 'Happy Customers'],
    [Award, '35+', 'Years of Experience'],
    [Sprout, '10,00,000+', 'Plants Nurtured'],
    [MapPin, '1', 'Nursery Location'],
  ]
  return (
    <section className="ap-nums cream" ref={ref}>
      <span className="ap-leaf ap-leaf-bl" aria-hidden="true">🌱</span>
      <div className="wrap ap-nums-g">
        <div className="ap-nums-left rv-l">
          <span className="eyebrow gold">Our Growth</span>
          <h3 className="ap-nums-title">IN NUMBERS <Leaf size={20} style={{ display: 'inline', verticalAlign: 'middle', color: '#2b7a2a' }} /></h3>
        </div>
        <div className="ap-stats">
          {STATS.map(([I, a, b], i) => (
            <div key={b} className="ap-stat rv" style={{ animationDelay: `${i * 0.1}s` }}>
              <I size={26} strokeWidth={1.5} />
              <strong>{a}</strong>
              <span>{b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function OurJourney() {
  const ref = useReveal()
  return (
    <section className="ap-journey dark-sec" ref={ref}>
      <div className="wrap ap-journey-g">
        <div className="ap-journey-text rv-l">
          <span className="eyebrow">Our Story</span>
          <h2>Our Journey</h2>
          <p>What started as a simple vision to make greenery a part of every home has grown into a trusted nursery, offering a wide variety of healthy, vibrant and sustainable plants for homes, gardens and landscapes.</p>
        </div>
        <div className="ap-journey-imgs">
          <img className="rv-s" style={{ animationDelay: '.1s' }} src={img('about4.jpg')} alt="Nursery expert tending plants" loading="lazy" />
          <img className="rv-s" style={{ animationDelay: '.25s' }} src={img('about2.jpg')} alt="Greenhouse pathway" loading="lazy" />
          <img className="rv-s" style={{ animationDelay: '.4s' }} src={img('about1.jpg')} alt="Colourful nursery plants" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

function WhyChooseUs() {
  const ref = useReveal()
  const FEATURES_WHY = [
    [Leaf, 'Wide Variety\nof Plants'],
    [ShieldCheck, 'High-Quality &\nHealthy Plants'],
    [Target, 'Expert\nGuidance'],
    [Sprout, 'Plant Care &\nSetup Support'],
    [Recycle, 'Eco-Friendly\nPractices'],
  ]
  return (
    <section className="ap-why cream" ref={ref}>
      <span className="ap-leaf ap-leaf-tr" aria-hidden="true">🍃</span>
      <div className="wrap">
        <div className="ap-why-top">
          <h2 className="ap-why-h2 rv">
            <Leaf size={26} className="ap-why-leaf" /> Why Choose Us?
          </h2>
          <p className="ap-why-sub rv" style={{ animationDelay: '.15s' }}>
            We go beyond just providing plants — we offer expert support, healthy varieties and a greener lifestyle for every plant lover.
          </p>
        </div>
        <div className="ap-why-cards">
          {FEATURES_WHY.map(([I, label], i) => (
            <div key={label} className="ap-why-card rv" style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
              <div className="ap-why-icon"><I size={28} strokeWidth={1.4} /></div>
              <span>{label.split('\n').map((l, j) => <span key={j}>{l}<br /></span>)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutValues() {
  const ref = useReveal()
  return (
    <section className="dark-sec" ref={ref}>
      <div className="wrap ap-values-g">
        <div className="rv-l">
          <span className="eyebrow">Our Values</span>
          <h2>What Drives Us</h2>
          <p style={{ color: '#cfe0c3', fontSize: '.92rem', marginTop: 8, maxWidth: 260, lineHeight: 1.65 }}>
            The principles that guide everything we do at our nursery.
          </p>
        </div>
        <div className="ap-vgrid">
          {VALUES.map(([I, a, b], i) => (
            <div key={a} className="ap-vcard rv" style={{ animationDelay: `${i * 0.12}s` }}>
              <div className="ap-vcard-icon"><I size={28} strokeWidth={1.4} /></div>
              <strong>{a}</strong>
              <span>{b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutCTA() {
  const ref = useReveal()
  return (
    <section className="ap-cta cream" ref={ref}>
      <div className="wrap ap-cta-g">
        <img src={img('about3.jpg')} alt="Indoor plants" className="ap-cta-img rv-s" />
        <div className="ap-cta-text rv" style={{ animationDelay: '.15s' }}>
          <h2>Let's Grow Something <em>Together</em></h2>
          <p>Visit our nursery, explore our plant collection and get expert guidance for your green space.</p>
        </div>
        <Link to="/contact" className="btn primary ap-cta-btn rv" style={{ animationDelay: '.28s' }}>
          Get in Touch <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}

const AboutPage = () => (
  <><AboutHero /><AboutNumbers /><OurJourney /><WhyChooseUs /><AboutValues /><AboutCTA /></>
)

function PlantsPage() {
  const [activeCat, setActiveCat] = useState('All Plants')
  const [page, setPage] = useState(1)
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const itemsPerPage = 10
  const ref = useReveal([page, activeCat])

  // Dynamically loaded strictly from public/img/public/public
  const allPlants = PLANTS_FROM_DIR

  const filtered = activeCat === 'All Plants'
    ? allPlants
    : allPlants.filter((p) => {
      const cats = PLANT_CATEGORY_MAP[p.name] || []
      return cats.includes(activeCat)
    })

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage))
  const startIndex = (page - 1) * itemsPerPage
  const paginated = filtered.slice(startIndex, startIndex + itemsPerPage)

  const handleCatChange = (cat) => {
    setActiveCat(cat)
    setPage(1)
    setLightboxIndex(null)
  }

  const handlePageChange = (p) => {
    setPage(p)
    const el = document.getElementById('plants-collection-top')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length)
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i + 1) % filtered.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIndex, filtered.length])

  const activePlant = lightboxIndex !== null ? filtered[lightboxIndex] : null

  return (
    <div className="pl-page-root" ref={ref}>
      {/* Botanical Corner Leaf Decorations matching design */}
      <span className="pl-deco-leaf pl-deco-tl" aria-hidden="true">🌿</span>
      <span className="pl-deco-leaf pl-deco-tr" aria-hidden="true">🍃</span>
      <span className="pl-deco-leaf pl-deco-bl" aria-hidden="true">🍃</span>
      <span className="pl-deco-leaf pl-deco-br" aria-hidden="true">🌿</span>

      <div className="wrap pl-content-wrap">
        <div id="plants-collection-top" style={{ scrollMarginTop: '80px' }} />

        {/* ── Section Header ── */}
        <div className="pl-header rv">
          <div className="pl-eyebrow-wrap">
            <span className="pl-line" />
            <span className="pl-eyebrow">OUR PLANTS</span>
            <span className="pl-line" />
          </div>
          <h1 className="pl-title">
            Explore Our Plant Collection <span className="pl-title-leaf">🌿</span>
          </h1>
          <p className="pl-sub">
            A wide variety of healthy, high-quality plants for your home, garden and landscape.
          </p>

          {/* ── Category Filter Pills ── */}
          <div className="pl-filter-bar">
            {ALL_PLANTS_CATS.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                className={'pl-filter-pill' + (activeCat === label ? ' active' : '')}
                onClick={() => handleCatChange(label)}
              >
                <Icon size={17} strokeWidth={1.7} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Plants Grid (10 per page, 5 cols on desktop) ── */}
        <div className="pl-grid" key={`pl-page-${page}-${activeCat}`}>
          {paginated.map((plant, idx) => {
            const globalIndex = startIndex + idx
            const botanicalName = plant.botanicalName || PLANT_BOTANICAL_MAP[plant.name]
            return (
              <article
                key={plant.id}
                className="pl-card"
                style={{ '--i': idx, animationDelay: `${idx * 0.05}s` }}
                onClick={() => setLightboxIndex(globalIndex)}
                tabIndex={0}
                role="button"
                aria-label={`View enlarged photo of ${plant.name}${botanicalName ? ` (${botanicalName})` : ''}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setLightboxIndex(globalIndex)
                  }
                }}
              >
                <div className="pl-card-img-wrap">
                  <img src={plant.src} alt={`${plant.name}${botanicalName ? ` (${botanicalName})` : ''}`} loading="lazy" />
                </div>
                <div className="pl-card-pill">
                  <div className="pl-card-title-row">
                    <span className="pl-pill-leaf" aria-hidden="true">🌿</span>
                    <strong className="pl-card-name">{plant.name}</strong>
                    <span className="pl-pill-leaf" aria-hidden="true">🌿</span>
                  </div>
                  {botanicalName && (
                    <em className="pl-card-botanical">{botanicalName}</em>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {/* Empty state if category has no plants */}
        {filtered.length === 0 && (
          <div className="pl-empty-box rv">
            <p>Our {activeCat} varieties are grown directly at our Kadiyam nursery. Ask us on WhatsApp!</p>
            <button type="button" className="btn primary" onClick={() => handleCatChange('All Plants')}>
              View All Plants
            </button>
          </div>
        )}

        {/* ── Pagination (< 1 2 >) ── */}
        {totalPages > 1 && (
          <div className="pl-pagination">
            <button
              type="button"
              className="pl-page-nav-arrow"
              disabled={page === 1}
              onClick={() => handlePageChange(Math.max(1, page - 1))}
              aria-label="Previous Page"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="pl-page-numbers">
              {[...Array(totalPages)].map((_, i) => {
                const num = i + 1
                return (
                  <button
                    key={num}
                    type="button"
                    className={'pl-page-num' + (page === num ? ' active' : '')}
                    onClick={() => handlePageChange(num)}
                  >
                    {num}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              className="pl-page-nav-arrow"
              disabled={page === totalPages}
              onClick={() => handlePageChange(Math.min(totalPages, page + 1))}
              aria-label="Next Page"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      {/* ── Lightbox Modal (matches attached design reference) ── */}
      {activePlant && (
        <div
          className="pl-lb-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null)
          }}
          role="dialog"
          aria-modal="true"
          aria-label={activePlant.name}
        >
          <div className="pl-lb-modal">
            {/* Close Button top-right */}
            <button
              type="button"
              className="pl-lb-close-btn"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close enlarged view"
            >
              <X size={20} />
            </button>

            {/* Image Container with Prev/Next buttons */}
            <div className="pl-lb-img-container">
              {filtered.length > 1 && (
                <button
                  type="button"
                  className="pl-lb-nav-btn pl-lb-prev"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length)
                  }}
                  aria-label="Previous Plant"
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              <img
                src={activePlant.src}
                alt={`${activePlant.name}${(activePlant.botanicalName || PLANT_BOTANICAL_MAP[activePlant.name]) ? ` (${activePlant.botanicalName || PLANT_BOTANICAL_MAP[activePlant.name]})` : ''}`}
                className="pl-lb-img"
              />

              {filtered.length > 1 && (
                <button
                  type="button"
                  className="pl-lb-nav-btn pl-lb-next"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightboxIndex((i) => (i + 1) % filtered.length)
                  }}
                  aria-label="Next Plant"
                >
                  <ChevronRight size={22} />
                </button>
              )}
            </div>

            {/* Bottom Caption Bar */}
            <div className="pl-lb-caption-bar">
              <div className="pl-lb-caption-inner">
                <div className="pl-lb-pill">
                  <span className="pl-lb-leaf" aria-hidden="true">🌿</span>
                  <h2 className="pl-lb-name">{activePlant.name}</h2>
                  <span className="pl-lb-leaf" aria-hidden="true">🌿</span>
                </div>
                {(activePlant.botanicalName || PLANT_BOTANICAL_MAP[activePlant.name]) && (
                  <p className="pl-lb-botanical"><em>{activePlant.botanicalName || PLANT_BOTANICAL_MAP[activePlant.name]}</em></p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* Gallery images from plants folder only */
const PLANT_IMGS = [
  'plants/plants/Alternanthera.jpeg',
  'plants/plants/Amazon-Blue.jpeg',
  'plants/plants/blue-daze.jpeg',
  'plants/plants/Chinese-violet.jpeg',
  'plants/plants/coleus.jpeg',
  'plants/plants/Copperleaf.jpeg',
  'plants/plants/globe-amaranth.jpeg',
  'plants/plants/lantana.jpeg',
  'plants/plants/moss-rose.jpeg',
  'plants/plants/portulaca.jpeg',
  'plants/plants/purple-perilla.jpeg',
  'plants/plants/ti-plant.jpeg',
  'plants/plants/variegated-Chinese-violet.jpeg',
  'plants/plants/white-buttercup.jpeg',
  'plants/plants/white-Mexican-petunia.jpeg',
  'plants/plants/yellow-alder.jpeg',
]

function GalleryPage() {
  const ref = useReveal()
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setLightbox(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const prev = () => setLightbox((i) => (i - 1 + PLANT_IMGS.length) % PLANT_IMGS.length)
  const next = () => setLightbox((i) => (i + 1) % PLANT_IMGS.length)

  const openImg = (i) => setLightbox(i)

  return (
    <>
      {/* Full dark-green bento section */}
      <section className="gal-page" ref={ref}>
        <span className="gal-deco gal-deco-tl" aria-hidden="true">🌿</span>
        <span className="gal-deco gal-deco-tr" aria-hidden="true">🍃</span>

        <div className="wrap gal-wrap">
          {/* Title */}
          <div className="gal-title-block rv-l">
            <h1 className="gal-title"><em>Our</em> Gallery</h1>
            <p className="gal-subtitle">A glimpse of our nursery, plant collections and green spaces.</p>
          </div>

          {/* Single unified mosaic grid — no separate sections */}
          <div className="gal-mosaic">
            {PLANT_IMGS.map((src, i) => (
              <div
                key={i}
                className={`gal-cell rv-s gal-cell-${i}`}
                style={{ animationDelay: `${(i % 10) * 0.07}s` }}
                onClick={() => openImg(i)}
                role="button" tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && openImg(i)}
                aria-label={`View plant image ${i + 1}`}
              >
                <img src={img(src)} alt="" loading="lazy" />
                <div className="gal-ov"><ZoomIn size={22} /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="lb-backdrop" onClick={() => setLightbox(null)}>
          <button className="lb-close" onClick={() => setLightbox(null)} aria-label="Close">✕</button>
          <button className="lb-arrow lb-prev" onClick={(e) => { e.stopPropagation(); prev() }} aria-label="Previous">
            <ChevronLeft size={32} />
          </button>
          <div className="lb-img-wrap" onClick={(e) => e.stopPropagation()}>
            <img src={img(PLANT_IMGS[lightbox])} alt="" className="lb-img" />
          </div>
          <button className="lb-arrow lb-next" onClick={(e) => { e.stopPropagation(); next() }} aria-label="Next">
            <ChevronRight size={32} />
          </button>
          <div className="lb-counter">{lightbox + 1} / {PLANT_IMGS.length}</div>
        </div>
      )}
    </>
  )
}

/* ── Blogs & Plant Stories ────────────────────────────────── */
function BlogsPage() {
  const [page, setPage] = useState(1)
  const ref = useReveal([page])
  const itemsPerPage = 6

  // Featured story is the 1st story (10 Easy Plant Care Tips for a Healthier Home Garden)
  const featuredStory = BLOG_STORIES.find((s) => s.featured) || BLOG_STORIES[0]
  // Remaining 9 stories go into the grid
  const gridStories = BLOG_STORIES.filter((s) => s.id !== featuredStory.id)

  const totalPages = Math.ceil(gridStories.length / itemsPerPage)
  const startIndex = (page - 1) * itemsPerPage
  const paginatedStories = gridStories.slice(startIndex, startIndex + itemsPerPage)

  const handlePageChange = (newPage) => {
    setPage(newPage)
    const el = document.getElementById('stories-grid-top')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="blog-page-root" ref={ref}>
      {/* ── Hero Section ── */}
      <section className="blog-hero">
        <span className="blog-leaf-deco blog-leaf-tl" aria-hidden="true">🌿</span>
        <span className="blog-leaf-deco blog-leaf-tr" aria-hidden="true">🍃</span>
        <div className="wrap blog-hero-in">
          <div className="blog-eyebrow-wrap rv">
            <span className="blog-line" />
            <span className="blog-eyebrow-txt">Our Blogs</span>
            <span className="blog-line" />
          </div>
          <h1 className="blog-hero-h1 rv" style={{ animationDelay: '.1s' }}>
            Plant Stories, Tips &amp; <em>Care Guides</em>
          </h1>
          <p className="blog-hero-sub rv" style={{ animationDelay: '.2s' }}>
            Simple, practical and inspiring ideas for a greener life.
          </p>
        </div>
      </section>

      {/* ── Main Content Area ── */}
      <section className="blog-main-sec">
        <div className="wrap">
          {/* Featured Card (Page 1) */}
          {page === 1 && (
            <article className="blog-featured-card" style={{ animationDelay: '.1s' }}>
              <div className="blog-feat-img-col">
                <Link to={`/blogs/${featuredStory.slug}`}>
                  <img src={img(featuredStory.img)} alt={featuredStory.title} loading="eager" />
                </Link>
              </div>
              <div className="blog-feat-content-col">
                <div className="blog-badges">
                  <span className="blog-badge-feat">Featured Guide</span>
                  <span className="blog-badge-cat">{featuredStory.category}</span>
                </div>
                <h2 className="blog-feat-title">
                  <Link to={`/blogs/${featuredStory.slug}`}>{featuredStory.title}</Link>
                </h2>
                <p className="blog-feat-excerpt">{featuredStory.excerpt}</p>
                <div className="blog-feat-meta">
                  <span className="blog-meta-date">
                    <Calendar size={14} /> {featuredStory.date}
                  </span>
                  <span className="blog-meta-dot">•</span>
                  <span className="blog-meta-time">
                    <Clock size={14} /> {featuredStory.readTime}
                  </span>
                  <Link
                    to={`/blogs/${featuredStory.slug}`}
                    className="blog-read-btn"
                    aria-label={`Read story: ${featuredStory.title}`}
                  >
                    <span>Read More</span>
                    <i className="blog-arrow-circle"><ArrowRight size={16} /></i>
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Page 2 Top Header / Breadcrumb */}
          {page > 1 && (
            <div className="blog-page-indicator">
              <div className="blog-page-indicator-in">
                <span>Page {page} of {totalPages} • More Plant Stories</span>
                <button
                  type="button"
                  className="blog-back-to-p1"
                  onClick={() => handlePageChange(1)}
                >
                  <ChevronLeft size={16} /> Back to Page 1
                </button>
              </div>
            </div>
          )}

          <div id="stories-grid-top" style={{ scrollMarginTop: '100px' }} />

          {/* ── Stories Grid ── */}
          <div className="blog-grid" key={`page-${page}`}>
            {paginatedStories.map((story, i) => (
              <article
                key={story.id}
                className="blog-card"
                style={{ '--card-index': i, animationDelay: `${i * 0.08}s` }}
              >
                <Link to={`/blogs/${story.slug}`} className="blog-card-img-wrap" tabIndex={-1}>
                  <img src={img(story.img)} alt={story.title} loading="lazy" />
                  <span className="blog-card-cat-tag">{story.category}</span>
                </Link>
                <div className="blog-card-body">
                  <h3 className="blog-card-title">
                    <Link to={`/blogs/${story.slug}`}>{story.title}</Link>
                  </h3>
                  <p className="blog-card-excerpt">{story.excerpt}</p>
                  <div className="blog-card-foot">
                    <div className="blog-card-meta-inline">
                      <span className="blog-meta-date">{story.date}</span>
                      <span className="blog-meta-dot">•</span>
                      <span className="blog-meta-time">{story.readTime}</span>
                    </div>
                    <Link
                      to={`/blogs/${story.slug}`}
                      className="blog-card-read-link"
                      aria-label={`Read more: ${story.title}`}
                    >
                      <span>Read More</span>
                      <i className="blog-card-circle-btn"><ArrowRight size={15} /></i>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* ── Pagination ── */}
          {totalPages > 1 && (
            <div className="blog-pagination">
              <button
                type="button"
                className="blog-page-nav"
                disabled={page === 1}
                onClick={() => handlePageChange(Math.max(1, page - 1))}
                aria-label="Previous Page"
              >
                <ChevronLeft size={18} /> Prev
              </button>

              <div className="blog-page-numbers">
                {[...Array(totalPages)].map((_, idx) => {
                  const num = idx + 1
                  return (
                    <button
                      key={num}
                      type="button"
                      className={'blog-page-num' + (page === num ? ' active' : '')}
                      onClick={() => handlePageChange(num)}
                    >
                      {num}
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                className="blog-page-nav"
                disabled={page === totalPages}
                onClick={() => handlePageChange(Math.min(totalPages, page + 1))}
                aria-label="Next Page"
              >
                Next <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

/* ── Dedicated Article Page (/blogs/:slug) ────────────────── */
function BlogArticlePage() {
  const { slug } = useParams()
  const ref = useReveal()
  const story = BLOG_STORIES.find((s) => s.slug === slug)

  if (!story) {
    return (
      <div className="art-not-found cream">
        <div className="wrap center" style={{ padding: '120px 20px' }}>
          <h1>Story Not Found</h1>
          <p>The plant care guide you are looking for doesn't exist or has moved.</p>
          <Link to="/blogs" className="btn primary" style={{ marginTop: '20px' }}>
            <ArrowLeft size={16} /> Back to All Stories
          </Link>
        </div>
      </div>
    )
  }

  const related = BLOG_STORIES.filter((s) => s.id !== story.id).slice(0, 3)

  return (
    <article className="art-page-root" ref={ref}>
      {/* ── Article Header ── */}
      <header className="art-header">
        <div className="wrap art-header-wrap">
          <Link to="/blogs" className="art-back-link rv">
            <ArrowLeft size={16} /> Back to all stories
          </Link>

          <div className="art-meta-pills rv" style={{ animationDelay: '.08s' }}>
            <span className="art-cat-pill">{story.category}</span>
            <span className="art-meta-item"><Calendar size={14} /> {story.date}</span>
            <span className="art-meta-dot">•</span>
            <span className="art-meta-item"><Clock size={14} /> {story.readTime}</span>
          </div>

          <h1 className="art-title rv" style={{ animationDelay: '.15s' }}>
            {story.title}
          </h1>

          <p className="art-lead rv" style={{ animationDelay: '.22s' }}>
            {story.excerpt}
          </p>

          <div className="art-author-bar rv" style={{ animationDelay: '.28s' }}>
            <div className="art-author-avatar">🌿</div>
            <div>
              <strong>Sri Shivahari Ayyappa Nursery</strong>
              <span>Horticulture &amp; Botanical Guidance • Kadiyam, Andhra Pradesh</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Hero Image ── */}
      <div className="wrap art-img-container rv-s" style={{ animationDelay: '.2s' }}>
        <img src={img(story.img)} alt={story.title} className="art-hero-img" />
      </div>

      {/* ── Botanical Quick Facts Card ── */}
      <div className="wrap art-body-wrap">
        <div className="art-facts-card rv">
          <div className="art-facts-head">
            <Sparkles size={20} className="art-gold-icon" />
            <h3>Botanical &amp; Growth Quick Facts</h3>
          </div>
          <div className="art-facts-grid">
            <div className="art-fact-item">
              <span className="art-fact-label">Botanical Name</span>
              <strong className="art-fact-val italic">{story.botanicalName}</strong>
            </div>
            <div className="art-fact-item">
              <span className="art-fact-label">Plant Family</span>
              <strong className="art-fact-val">{story.family}</strong>
            </div>
            <div className="art-fact-item">
              <span className="art-fact-label">Native Habitat</span>
              <strong className="art-fact-val">{story.nativeRegion}</strong>
            </div>
            <div className="art-fact-item">
              <span className="art-fact-label">Sunlight Exposure</span>
              <strong className="art-fact-val">{story.sunlight}</strong>
            </div>
            <div className="art-fact-item">
              <span className="art-fact-label">Watering Protocol</span>
              <strong className="art-fact-val">{story.watering}</strong>
            </div>
            <div className="art-fact-item">
              <span className="art-fact-label">Ideal Soil Medium</span>
              <strong className="art-fact-val">{story.soilType}</strong>
            </div>
          </div>
        </div>

        {/* ── Main Article Body Text ── */}
        <div className="art-content">
          <div className="art-overview-box">
            <p className="art-overview-text">{story.overview}</p>
          </div>

          {story.sections.map((sec, idx) => (
            <section key={idx} className="art-section-block">
              <h2>{sec.heading}</h2>
              <p>{sec.content}</p>
            </section>
          ))}

          {/* ── Care Checklist Box ── */}
          {story.careChecklist && story.careChecklist.length > 0 && (
            <div className="art-checklist-box">
              <h3>
                <CheckCircle2 size={22} className="art-check-icon" /> Essential Care Instructions Checklist
              </h3>
              <ul className="art-checklist">
                {story.careChecklist.map((item, i) => (
                  <li key={i}>
                    <CheckCircle2 size={16} className="art-check-bullet" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ── Nursery Grower's Note (Sri Shivahari Ayyappa Nursery) ── */}
          {story.growerTip && (
            <aside className="art-grower-tip-card">
              <div className="art-tip-badge">
                <Leaf size={16} /> Sri Shivahari Ayyappa Nursery Grower's Note
              </div>
              <p>"{story.growerTip}"</p>
              <small>— Horticultural Team, Kadiyam, Rajahmundry</small>
            </aside>
          )}

          {/* ── Factual References & Source Links ── */}
          {story.sourceLinks && story.sourceLinks.length > 0 && (
            <div className="art-sources-box">
              <div className="art-sources-head">
                <BookOpen size={18} />
                <h4>Reliable Botanical &amp; Horticultural Sources</h4>
              </div>
              <ul className="art-sources-list">
                {story.sourceLinks.map((src, i) => (
                  <li key={i}>
                    <a href={src.url} target="_blank" rel="noopener noreferrer" className="art-source-link">
                      <span>{src.name}</span>
                      <ExternalLink size={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ── Direct WhatsApp Consultation Banner ── */}
          <div className="art-consult-box">
            <div className="art-consult-text">
              <h3>Have questions about growing this plant?</h3>
              <p>Chat directly with our nursery plant specialists in Kadiyam for live care advice, healthy saplings, and custom potting mixes.</p>
            </div>
            <a
              href={wa(`Hello Sri Shivahari Ayyappa Nursery! I am reading your guide on "${story.title}" and would like assistance.`)}
              target="_blank"
              rel="noreferrer"
              className="art-wa-btn"
            >
              <WhatsAppIcon size={20} color="#fff" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* ── Related Stories Section ── */}
        <section className="art-related-sec">
          <div className="art-related-top">
            <span className="eyebrow gold">Keep Learning</span>
            <h2>Related Plant Stories</h2>
          </div>
          <div className="art-related-grid">
            {related.map((rel) => (
              <article key={rel.id} className="blog-card">
                <Link to={`/blogs/${rel.slug}`} className="blog-card-img-wrap">
                  <img src={img(rel.img)} alt={rel.title} loading="lazy" />
                  <span className="blog-card-cat-tag">{rel.category}</span>
                </Link>
                <div className="blog-card-body">
                  <h3 className="blog-card-title">
                    <Link to={`/blogs/${rel.slug}`}>{rel.title}</Link>
                  </h3>
                  <div className="blog-card-foot">
                    <span className="blog-meta-date">{rel.date}</span>
                    <Link to={`/blogs/${rel.slug}`} className="blog-card-circle-btn" aria-label={`Read ${rel.title}`}>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="center" style={{ marginTop: '40px' }}>
            <Link to="/blogs" className="btn ghost">
              <ArrowLeft size={16} /> View All 10 Plant Guides
            </Link>
          </div>
        </section>
      </div>
    </article>
  )
}

const ContactPage = () => <ContactFull />

/* ── Full Contact Page ───────────────────────────────────── */
function ContactFull() {
  const ref = useReveal()
  const [f, setF] = useState({ name: '', phone: '', email: '', msg: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const text = `Hello Sri Shivahari Ayyappa Nursery! 🌿\n\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email || 'Not provided'}\n\nMessage:\n${f.msg}`
    window.open(`https://wa.me/919963333672?text=${encodeURIComponent(text)}`, '_blank')
  }

  const INFO_CARDS = [
    {
      icon: Phone,
      label: 'Call Us',
      value: '+91 94413 86472',
      href: 'tel:+919441386472',
      highlight: false,
    },
    {
      icon: WhatsAppIcon,
      label: 'WhatsApp',
      value: '+91 99633 33672',
      href: 'https://wa.me/919963333672',
      highlight: true,
    },
    {
      icon: Phone,
      label: 'Alternate Phone',
      value: INFO.phoneAlt,
      href: `tel:${INFO.phoneAlt.replace(/\s/g, '')}`,
      highlight: false,
    },
    {
      icon: MapPin,
      label: 'Our Location',
      value: 'Kadiyam, Rajahmundry,\nAndhra Pradesh',
      href: 'https://maps.google.com/?q=Kadiyam+Rajahmundry+Andhra+Pradesh',
      highlight: false,
    },
  ]

  const FEATURES = [
    [Sprout, 'Expert Guidance', 'Get plant care tips from our experts'],
    [Leaf, 'Wide Variety', 'Choose from a rich collection of healthy plants'],
    [ShieldCheck, 'Reliable Support', 'Quick and friendly assistance'],
    [Users, "Plant Lovers' Hub", 'A trusted destination for every gardening need'],
  ]

  return (
    <div className="cp-page" ref={ref}>
      {/* ── Header ── */}
      <div className="cp-header cream">
        <span className="cp-leaf cp-tl" aria-hidden="true">🌿</span>
        <span className="cp-leaf cp-tr" aria-hidden="true">🍃</span>
        <div className="cp-eyebrow-wrap rv">
          <span className="cp-line" />
          <span className="cp-eyebrow-txt">Get in Touch</span>
          <span className="cp-line" />
        </div>
        <h1 className="cp-h1 rv" style={{ animationDelay: '.1s' }}>
          Contact Us <Leaf size={28} className="cp-h1-leaf" />
        </h1>
        <p className="cp-sub rv" style={{ animationDelay: '.2s' }}>
          Have a question, need plant suggestions,<br />or want to visit our nursery? We're here to help!
        </p>
      </div>

      {/* ── Main 2-col ── */}
      <section className="cream cp-main">
        <div className="wrap cp-grid">

          {/* Left: info cards */}
          <div className="cp-cards">
            {INFO_CARDS.map((c, i) => (
              <a
                key={i}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className={'cp-card rv' + (c.highlight ? ' cp-card-hl' : '')}
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <div className={'cp-icon' + (c.highlight ? ' cp-icon-hl' : '')}>
                  <c.icon size={22} />
                </div>
                <div>
                  <span className="cp-card-label">{c.label}</span>
                  <strong className="cp-card-value">
                    {c.value.split('\n').map((l, j) => <span key={j}>{l}<br /></span>)}
                  </strong>
                </div>
              </a>
            ))}
          </div>

          {/* Right: form card */}
          <div className="cp-form-card rv-r" style={{ animationDelay: '.15s' }}>
            <div className="cp-form-head">
              <div className="cp-form-icon"><Leaf size={20} /></div>
              <div>
                <h2>Send Us a Message</h2>
                <p>Fill in the details below and we'll get back to you soon on WhatsApp.</p>
              </div>
            </div>
            <form onSubmit={submit} className="cp-form">
              <div className="cp-row2">
                <div className="cp-field">
                  <Users size={15} className="cp-field-icon" />
                  <input required placeholder="Your Name *" value={f.name} onChange={set('name')} />
                </div>
                <div className="cp-field">
                  <Phone size={15} className="cp-field-icon" />
                  <input required type="tel" placeholder="Your Phone *" value={f.phone} onChange={set('phone')} />
                </div>
              </div>
              <div className="cp-field">
                <Mail size={15} className="cp-field-icon" />
                <input type="email" placeholder="Your Email" value={f.email} onChange={set('email')} />
              </div>
              <div className="cp-field">
                <MessageCircle size={15} className="cp-field-icon cp-field-icon-top" />
                <textarea required rows={4} placeholder="Your Message *" value={f.msg} onChange={set('msg')} />
              </div>
              <button type="submit" className="cp-submit">
                <WhatsAppIcon size={19} color="#fff" /> Send on WhatsApp <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── Bottom features strip ── */}
      <section className="cp-features cream">
        <div className="wrap cp-feat-grid">
          {FEATURES.map(([I, title, sub], i) => (
            <div key={title} className="cp-feat rv" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="cp-feat-icon"><I size={28} strokeWidth={1.4} /></div>
              <strong>{title}</strong>
              <span>{sub}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

/* ── App root ────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/plants" element={<PlantsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogArticlePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <a className="fab" href={wa()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppIcon size={32} color="#fff" />
      </a>
      <Footer />
    </>
  )
}
