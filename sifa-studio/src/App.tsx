import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Menu, X, ChevronLeft, ChevronRight, Plus, Phone, MessageCircle, MapPin, Ruler, Layers, PencilRuler, Focus, ImageOff } from 'lucide-react';
import { business, categories, getProjects, services, type Category, type Project, type ProjectImage } from './data';

const nav = [['Home', 'home'], ['About', 'about'], ['Services', 'services'], ['Our Projects', 'projects'], ['Contact', 'contact']];

function Wordmark() {
  return (
    <span className="wordmark">
      <span>SIFA<span className="wordmark-dot">.</span></span>
      <small>INTERIOR WORKS &amp;<br />MODULAR KITCHEN</small>
    </span>
  );
}

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.72, delay, ease: [0.2, 0.65, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Photo({ src, alt, className = '', eager = false }: ProjectImage & { className?: string; eager?: boolean }) {
  const [error, setError] = useState(false);
  return error ? (
    <span className={`image-error ${className}`} role="img" aria-label={alt}>
      <ImageOff size={26} />
      <span>Photograph unavailable</span>
    </span>
  ) : (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      onError={() => setError(true)}
    />
  );
}

function App() {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [category, setCategory] = useState<Category>('All Projects');
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const lastProjectButton = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const hero = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);

  const fetchProjects = () => {
    setLoading(true);
    setLoadError(false);
    getProjects()
      .then(setProjects)
      .catch(() => setLoadError(true))
      .finally(() => setLoading(false));
  };

  useEffect(fetchProjects, []);

  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 40);
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-18% 0px -62% 0px' },
    );
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
    return () => {
      window.removeEventListener('scroll', scroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
      if (event.key === 'Tab') {
        const links = menuRef.current?.querySelectorAll<HTMLAnchorElement>('a');
        if (!links?.length) return;
        if (!event.shiftKey && document.activeElement === links[links.length - 1]) {
          event.preventDefault();
          menuButton.current?.focus();
        }
        if (event.shiftKey && document.activeElement === menuButton.current) {
          event.preventDefault();
          links[links.length - 1].focus();
        }
      }
    };
    const resize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener('keydown', key);
    window.addEventListener('resize', resize);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener('keydown', key);
      window.removeEventListener('resize', resize);
    };
  }, [menuOpen]);

  const filtered = category === 'All Projects' ? projects : projects.filter(project => project.category === category);

  function closeProject() {
    setSelected(null);
    requestAnimationFrame(() => lastProjectButton.current?.focus());
  }

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className={`header ${scrolled || menuOpen ? 'solid' : ''}`}>
        <a className="brand" href="#home" aria-label="SIFA home"><Wordmark /></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, id]) => (
            <a className={active === id ? 'active' : ''} href={`#${id}`} key={id}>{label}</a>
          ))}
        </nav>
        <a className="nav-quote" href="#contact">Get a Quote</a>
        <button
          ref={menuButton}
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: reduced ? 0 : 0.28, ease: [0.2, 0.65, 0.3, 1] }}
          >
            <nav aria-label="Mobile navigation">
              {nav.map(([label, id]) => (
                <a
                  href={`#${id}`}
                  key={id}
                  onClick={() => {
                    setMenuOpen(false);
                    document.getElementById(id)?.focus({ preventScroll: true });
                  }}
                >
                  {label}
                </a>
              ))}
              <a className="button ivory mobile-cta" href="#contact" onClick={() => setMenuOpen(false)}>
                Let’s talk about your home <ArrowUpRight size={17} />
              </a>
            </nav>
            <div className="mobile-menu-footer">
              <a href={business.phoneHref}>{business.phone}</a>
              <span>KANCHIPURAM, TAMIL NADU</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main" inert={menuOpen || selected ? true : undefined}>
        <section ref={hero} id="home" className="hero" tabIndex={-1}>
          <motion.div
            className="hero-image"
            style={{ y: reduced ? 0 : heroY, scale: reduced ? 1 : heroScale }}
          >
            <Photo
              src="/images/hero.webp"
              alt="Warm contemporary living room with natural materials and architectural detailing"
              eager
            />
          </motion.div>
          <div className="hero-shade" />
          <div className="hero-frame" aria-hidden="true" />

          <div className="hero-content container">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08 }}
              className="eyebrow light"
            >
              <span />THOUGHTFUL INTERIORS. PERSONAL SPACES.
            </motion.div>
            <motion.h1
              initial={reduced ? false : { opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.2, ease: [0.2, 0.65, 0.3, 1] }}
            >
              Spaces designed<br />
              around <em>your<br className="mobile-break" /> lifestyle.</em>
            </motion.h1>
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.36 }}
            >
              Thoughtfully crafted interiors, modern modular kitchens<br className="desktop-break" /> and bespoke woodwork. A home that feels like you.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <a className="button ivory" href="#projects">
                Explore Our Projects <ArrowUpRight size={18} />
              </a>
              <a className="button outline-light" href="#contact">
                Discuss Your Home
              </a>
            </motion.div>
          </div>

          <div className="hero-bottom container">
            <a href="#about" className="scroll-link">
              <span className="scroll-icon"><ArrowDown size={15} /></span>
              SCROLL TO DISCOVER
            </a>
            <span className="hero-location">
              <MapPin size={14} /> KANCHIPURAM, TAMIL NADU
            </span>
            <span className="hero-caption">
              Designed for living.<br />
              <strong>Crafted with care.</strong>
            </span>
          </div>
        </section>

        <div className="intro-strip">
          <span>Considered design.</span>
          <span className="strip-star" aria-hidden="true">✳</span>
          <span>Honest craftsmanship.</span>
          <span className="strip-star" aria-hidden="true">✳</span>
          <span>A home that’s yours.</span>
        </div>

        <section id="about" tabIndex={-1} className="about section container">
          <Reveal className="about-composition">
            <div className="about-main">
              <Photo src="/images/about-main.webp" alt="Light-filled architectural interior with timber detailing and open dining" />
            </div>
            <div className="about-detail">
              <Photo src="/images/about-detail.webp" alt="Thoughtfully composed living room and floating timber staircase" />
            </div>
            <span className="vertical-label">THE BEAUTY IS IN THE DETAILS</span>
          </Reveal>
          <Reveal className="about-copy" delay={0.1}>
            <div className="eyebrow">ABOUT SIFA</div>
            <h2>Crafting spaces.<br />Creating <em>experiences.</em></h2>
            <p>SIFA Interior Works &amp; Modular Kitchen brings together functional design and thoughtful craftsmanship to create serene, enduring residential interiors in Kanchipuram.</p>
            <p>From precision modular kitchens to custom wardrobes and bespoke timber joinery, we focus on making every space practical, calm, and unmistakably personal.</p>
            <div className="about-values">
              <span><PencilRuler size={20} strokeWidth={1.5} />Thoughtful<br />Design</span>
              <span><Layers size={20} strokeWidth={1.5} />Quality<br />Craftsmanship</span>
              <span><Ruler size={20} strokeWidth={1.5} />Functional<br />Spaces</span>
            </div>
            <a href="#services" className="text-link">Discover what we do <ArrowUpRight size={18} /></a>
          </Reveal>
        </section>

        <section id="services" tabIndex={-1} className="services section">
          <div className="container">
            <Reveal className="section-heading">
              <div>
                <div className="eyebrow">WHAT WE CREATE</div>
                <h2>Made for your home.<br /><em>Made for your life.</em></h2>
              </div>
              <p>From a single thoughtful detail to a complete interior, we bring purpose and personality to every corner.</p>
            </Reveal>

            <div className="service-featured">
              {services.slice(0, 2).map((service, idx) => (
                <Reveal key={service.title} delay={idx * 0.08}>
                  <a
                    href="#contact"
                    className="service-card"
                    onPointerMove={event => {
                      if (reduced || event.pointerType !== 'mouse') return;
                      const box = event.currentTarget.getBoundingClientRect();
                      event.currentTarget.style.setProperty('--tilt', `${((event.clientX - box.left) / box.width - 0.5) * 1.8}deg`);
                    }}
                    onPointerLeave={event => event.currentTarget.style.setProperty('--tilt', '0deg')}
                  >
                    <div className="service-image">
                      <Photo src={`/images/${service.image}.webp`} alt={`${service.title} design inspiration`} />
                      <span className="round-link" aria-hidden="true"><ArrowUpRight size={22} /></span>
                    </div>
                    <div className="service-copy">
                      <span className="service-index">0{idx + 1}</span>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>

            <div className="service-secondary">
              {services.slice(2).map((service, idx) => (
                <Reveal key={service.title} delay={idx * 0.06}>
                  <a className="service-card compact" href="#contact">
                    <div className="service-image">
                      <Photo src={`/images/${service.image}.webp`} alt={`${service.title} design inspiration`} />
                    </div>
                    <div className="service-title">
                      <h3>{service.title}</h3>
                      <ArrowUpRight size={19} />
                    </div>
                    <p>{service.description}</p>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" tabIndex={-1} className="projects section container">
          <Reveal className="section-heading">
            <div>
              <div className="eyebrow">THE PORTFOLIO EDIT</div>
              <h2>Every space<br />tells <em>a story.</em></h2>
            </div>
            <div className="portfolio-intro">
              <p>Explore our curated sample interior concepts across kitchens, living areas, bedrooms, and bespoke joinery.</p>
              <span className="demo-note">DEMO COLLECTION · ILLUSTRATIVE INSPIRATION</span>
            </div>
          </Reveal>

          <div className="filters" role="group" aria-label="Filter projects by category">
            {categories.map(item => (
              <button
                key={item}
                aria-pressed={category === item}
                className={category === item ? 'selected' : ''}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <p className="sr-only" role="status">
            {loading ? 'Loading projects' : `${filtered.length} projects shown`}
          </p>

          {loading && <div className="portfolio-loading" aria-label="Loading projects"><span /><span /></div>}
          {loadError && (
            <div className="load-error">
              <p>We couldn’t load the collection.</p>
              <button className="button primary" onClick={fetchProjects}>Try again</button>
            </div>
          )}

          <motion.div layout className={`portfolio-grid ${category !== 'All Projects' ? 'filtered' : ''}`}>
            <AnimatePresence mode="popLayout">
              {filtered.map((project, index) => (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: reduced ? 0 : 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: reduced ? 1 : 0.97 }}
                  transition={{ duration: reduced ? 0 : 0.38, ease: [0.2, 0.65, 0.3, 1] }}
                  className={`project-card project-${index % 6}`}
                  key={project.id}
                >
                  <button
                    onClick={event => {
                      lastProjectButton.current = event.currentTarget;
                      setSelected(project);
                    }}
                    aria-label={`View ${project.title}`}
                  >
                    <div className="project-image">
                      <Photo {...project.cover} />
                      <span className="project-open" aria-hidden="true"><Plus size={22} /></span>
                      <span className="project-view">EXPLORE CONCEPT</span>
                      {project.isDemo && <span className="project-badge">Sample Concept</span>}
                    </div>
                    <div className="project-meta">
                      <span>{project.category}</span>
                      <ArrowUpRight size={18} />
                    </div>
                    <h3>{project.title}</h3>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          <p className="portfolio-disclaimer">
            A glimpse of what’s possible. These sample concepts use illustrative interior photography for demonstration and are not verified SIFA commissions.
          </p>
        </section>

        <section id="approach" className="why section">
          <div className="container">
            <Reveal className="why-heading">
              <div className="eyebrow light">THE SIFA APPROACH</div>
              <h2>Design that works.<br /><em>Beautifully.</em></h2>
              <p>Good interiors don’t just look considered.<br />They make everyday living feel effortless.</p>
            </Reveal>
            <div className="why-grid">
              {[
                { icon: Ruler, title: 'Functional Designs', text: 'Spaces planned around real routines, with comfort and usability at their heart.' },
                { icon: Focus, title: 'Attention to Detail', text: 'From the alignment of a cabinet to the feel of a finish, the little things matter.' },
                { icon: PencilRuler, title: 'Customised Solutions', text: 'Thoughtful solutions shaped by your space, your taste and the way you live.' },
                { icon: Layers, title: 'Quality-Focused Work', text: 'Considered material choices and careful workmanship, brought together with purpose.' },
              ].map((item, idx) => (
                <Reveal key={item.title} className="why-item" delay={idx * 0.06}>
                  <div className="why-icon">
                    <item.icon strokeWidth={1.35} size={28} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="process section container">
          <Reveal className="section-heading">
            <div>
              <div className="eyebrow">YOUR HOME, OUR PROCESS</div>
              <h2>From idea to<br /><em>beautiful reality.</em></h2>
            </div>
            <p>A thoughtful journey, with you at the centre.<br />Here’s how your space takes shape.</p>
          </Reveal>
          <div className="process-steps">
            {[
              { title: 'Understanding Your Needs', text: 'We begin with your ideas, routines and what you want your home to feel like.' },
              { title: 'Planning & Design', text: 'Layouts and design directions bring the possibilities for your space into focus.' },
              { title: 'Material & Finish Selection', text: 'Explore colours, textures and materials that feel right for your home.' },
              { title: 'Execution & Installation', text: 'The agreed design takes shape through careful fabrication and installation.' },
              { title: 'Final Handover', text: 'We walk through the finished space together, down to the final details.' },
            ].map((step, index) => (
              <Reveal key={step.title} className="process-step" delay={index * 0.06}>
                <span className="step-number">0{index + 1}</span>
                <div className="step-line"><i /></div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" tabIndex={-1} className="contact">
          <div className="contact-scene">
            <Photo src="/images/contact.webp" alt="An inviting contemporary home interior" />
            <div className="contact-shade" />
            <Reveal className="contact-content container">
              <div className="eyebrow light">SOMETHING BEAUTIFUL STARTS WITH A CONVERSATION</div>
              <h2>Let’s create a space<br />you’ll <em>love.</em></h2>
              <p>Have a home interior project in mind?<br />Get in touch with us and let’s discuss your ideas.</p>
              <div className="contact-actions">
                <a className="button ivory" href={business.whatsapp} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={18} />Chat on WhatsApp
                </a>
                <a className="button outline-light" href={business.phoneHref}>
                  <Phone size={18} />Call {business.phone}
                </a>
              </div>
            </Reveal>
          </div>

          <div className="location-band container">
            <div className="location-copy">
              <div className="eyebrow">LET’S MEET</div>
              <h3>Rooted in Kanchipuram.<br />Inspired by your home.</h3>
              <p className="location-meta"><MapPin size={17} /> {business.location}, India</p>
              <p className="location-meta"><Phone size={17} /> <a href={business.phoneHref}>{business.phone}</a></p>
              <a href={business.maps} className="text-link" target="_blank" rel="noopener noreferrer">
                Find us on Google Maps <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="location-map">
              <iframe
                title="SIFA Interior Works business location in Kanchipuram"
                src={business.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </main>

      <footer inert={menuOpen || selected ? true : undefined}>
        <div className="footer-main container">
          <div className="footer-brand">
            <a href="#home" aria-label="SIFA home"><Wordmark /></a>
            <p>Thoughtful interiors. Personal spaces.<br />Beautifully made for the way you live.</p>
          </div>
          <div>
            <h4>EXPLORE</h4>
            {nav.slice(1).map(([label, id]) => (
              <a href={`#${id}`} key={id}>{label}</a>
            ))}
          </div>
          <div className="footer-services">
            <h4>OUR EXPERTISE</h4>
            {services.map(service => (
              <a href="#services" key={service.title}>{service.title}</a>
            ))}
          </div>
          <div>
            <h4>LET’S CONNECT</h4>
            <a href={business.phoneHref}>{business.phone}</a>
            <span>{business.location}</span>
            <a className="footer-whatsapp" href={business.whatsapp} target="_blank" rel="noopener noreferrer">
              Start a conversation <MessageCircle size={16} />
            </a>
          </div>
        </div>
        <div className="footer-bottom container">
          <span>© {new Date().getFullYear()} SIFA Interior Works &amp; Modular Kitchen.</span>
          <span>Designed with purpose. Crafted with care.</span>
        </div>
      </footer>

      <AnimatePresence>
        {selected && (
          <ProjectLightbox
            project={selected}
            projects={filtered}
            onClose={closeProject}
            onChange={setSelected}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

function ProjectLightbox({
  project,
  projects,
  onClose,
  onChange,
}: {
  project: Project;
  projects: Project[];
  onClose: () => void;
  onChange: (p: Project) => void;
}) {
  const [imageIndex, setImageIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const gallery = project.gallery.length ? project.gallery : [project.cover];
  const image = gallery[imageIndex] || gallery[0];

  useEffect(() => {
    setImageIndex(0);
  }, [project.id]);

  useEffect(() => {
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.showModal();
    return () => {
      document.body.style.overflow = old;
    };
  }, []);

  function step(direction: number) {
    setImageIndex(current => (current + direction + gallery.length) % gallery.length);
  }

  function changeProject(direction: number) {
    const index = projects.findIndex(p => p.id === project.id);
    setImageIndex(0);
    onChange(projects[(index + direction + projects.length) % projects.length]);
  }

  return (
    <motion.dialog
      ref={dialog}
      className="lightbox"
      aria-labelledby="project-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.25 }}
      onClick={event => {
        if (event.target === dialog.current) onClose();
      }}
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={event => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          step(1);
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          step(-1);
        }
      }}
    >
      <div className="lightbox-shell">
        <div className="lightbox-top">
          <span>SIFA / THE PORTFOLIO EDIT</span>
          <button className="close-lightbox" onClick={onClose} autoFocus aria-label="Close project">
            <span>CLOSE</span>
            <X size={20} />
          </button>
        </div>

        <div className="lightbox-layout">
          <div
            className="lightbox-visual"
            onTouchStart={event => {
              touchX.current = event.changedTouches[0].clientX;
            }}
            onTouchEnd={event => {
              if (touchX.current !== null) {
                const delta = event.changedTouches[0].clientX - touchX.current;
                if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
                touchX.current = null;
              }
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={image.src}
                className="lightbox-photo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.22 }}
              >
                <Photo {...image} eager />
              </motion.div>
            </AnimatePresence>
            {gallery.length > 1 && (
              <div className="image-controls">
                <button aria-label="Previous image" onClick={() => step(-1)}>
                  <ChevronLeft size={18} />
                </button>
                <span aria-live="polite">{imageIndex + 1} / {gallery.length}</span>
                <button aria-label="Next image" onClick={() => step(1)}>
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>

          <div className="lightbox-copy">
            <div className="eyebrow">{project.category}</div>
            <h2 id="project-title">{project.title}</h2>
            <p className="lightbox-description">{project.description}</p>
            {project.location && (
              <p className="lightbox-location">
                <MapPin size={15} /> {project.location}
              </p>
            )}
            {project.isDemo && (
              <span className="lightbox-demo">
                DEMONSTRATION CONCEPT<br />
                Illustrative photography · Not verified SIFA work
              </span>
            )}
            <div className="thumbnails">
              {gallery.map((item, index) => (
                <button
                  className={imageIndex === index ? 'current' : ''}
                  aria-label={`View image ${index + 1}`}
                  aria-pressed={imageIndex === index}
                  key={`${item.src}-${index}`}
                  onClick={() => setImageIndex(index)}
                >
                  <Photo {...item} />
                </button>
              ))}
            </div>
            <a className="button primary" href={business.whatsapp} target="_blank" rel="noopener noreferrer">
              Discuss a similar space <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div className="lightbox-bottom">
          <button onClick={() => changeProject(-1)} disabled={projects.length < 2}>
            <ChevronLeft size={18} /> Previous concept
          </button>
          <span>{projects.findIndex(p => p.id === project.id) + 1} OF {projects.length}</span>
          <button onClick={() => changeProject(1)} disabled={projects.length < 2}>
            Next concept <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </motion.dialog>
  );
}

export default App;
