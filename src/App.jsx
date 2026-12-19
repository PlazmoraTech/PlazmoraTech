import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleDollarSign,
  Code2,
  Compass,
  Globe2,
  Headphones,
  HeartHandshake,
  Instagram,
  Linkedin,
  MapPin,
  Menu,
  MonitorSmartphone,
  Phone,
  QrCode,
  ShoppingBag,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';

const services = [
  {
    icon: QrCode,
    number: '01',
    title: 'Restaurant QR menu websites',
    description:
      'Swap printed menus for a polished digital experience guests can open in seconds.',
    detail: 'Digital menus · QR setup · Easy updates',
  },
  {
    icon: Globe2,
    number: '02',
    title: 'Business website development',
    description:
      'A thoughtful, professional home online that earns trust and brings your offer to life.',
    detail: 'Business websites · Landing pages · Enquiries',
  },
  {
    icon: Compass,
    number: '03',
    title: 'Hotel & hospitality',
    description:
      'Showcase your rooms, amenities, and hospitality with a site built to inspire a visit.',
    detail: 'Property showcases · Booking enquiries',
  },
  {
    icon: ShoppingBag,
    number: '04',
    title: 'E-commerce websites',
    description:
      'Give your products a considered storefront, ready to meet customers wherever they shop.',
    detail: 'Online stores · Product pages · Catalogues',
  },
  {
    icon: Sparkles,
    number: '05',
    title: 'Digital catalogues',
    description:
      'Make browsing your products effortless, with a direct route to enquire on WhatsApp.',
    detail: 'Product collections · WhatsApp enquiries',
  },
  {
    icon: Headphones,
    number: '06',
    title: 'Website care & maintenance',
    description:
      'Keep your website current, dependable, and improving long after launch day.',
    detail: 'Updates · Technical support · Improvements',
  },
];

const values = [
  { icon: MonitorSmartphone, label: 'Modern & responsive designs' },
  { icon: CircleDollarSign, label: 'Affordable digital solutions' },
  { icon: Code2, label: 'Custom-built websites' },
  { icon: Smartphone, label: 'Mobile-first experience' },
  { icon: Headphones, label: 'Reliable support' },
  { icon: HeartHandshake, label: 'Customer-focused approach' },
];

const projects = [
  { category: 'Hospitality', title: 'The Sunday Table', type: 'Restaurant website', style: 'restaurant' },
  { category: 'Stay & explore', title: 'Fern & Field', type: 'Hotel website', style: 'hotel' },
  { category: 'Retail', title: 'Objects & Origin', type: 'Retail shop website', style: 'retail' },
  { category: 'Local business', title: 'Studio North', type: 'Business website', style: 'studio' },
];

const process = [
  { number: '01', title: 'Discover', text: 'We listen closely and get to know your business, audience, and goals.' },
  { number: '02', title: 'Design', text: 'We shape a distinctive visual direction and a clear, easy-to-use experience.' },
  { number: '03', title: 'Develop', text: 'We build a responsive, reliable website that works beautifully across devices.' },
  { number: '04', title: 'Launch & support', text: 'We help you go live, then stay close for updates and what comes next.' },
];

const whatsappUrl = 'https://wa.me/919529571277?text=';

function Logo({ footer = false }) {
  return (
    <a className={`brand${footer ? ' brand--footer' : ''}`} href="#home" aria-label="PlazmoraTech home">
      {!footer && (
        <span className="brand__image">
          <img src="/plazamora-logo.jpeg" alt="" />
        </span>
      )}
      {footer && <span className="brand__mark" aria-hidden="true">P</span>}
      {footer && <span className="brand__name">Plazmora<span>Tech</span></span>}
    </a>
  );
}

function ButtonLink({ href, children, variant = 'primary', icon: Icon = ArrowUpRight, ...props }) {
  return (
    <a className={`button button--${variant}`} href={href} {...props}>
      <span>{children}</span>
      <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const links = [
    ['Home', '#home'],
    ['Services', '#services'],
    ['Our work', '#work'],
    ['About', '#about'],
    ['Contact', '#contact'],
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav${menuOpen ? ' main-nav--open' : ''}`} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <ButtonLink href="#contact" variant="nav" icon={ArrowRight} onClick={closeMenu}>
            Let’s talk
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="A preview of a restaurant website on laptop and mobile devices">
      <div className="visual-orbit visual-orbit--one" />
      <div className="visual-orbit visual-orbit--two" />
      <div className="hero-visual__caption"><span className="status-dot" /> Digital, thoughtfully done</div>
      <div className="device-laptop">
        <div className="laptop-screen">
          <div className="preview-nav"><span>ATELIER / 09</span><span>MENU&nbsp;&nbsp; ABOUT&nbsp;&nbsp; BOOK</span></div>
          <div className="laptop-copy">
            <span className="eyebrow eyebrow--light">A table worth remembering</span>
            <strong>Good food.<br /><i>Good company.</i></strong>
            <span className="preview-cta">DISCOVER OUR MENU <ArrowRight size={12} /></span>
          </div>
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=82"
            alt=""
          />
          <div className="laptop-screen__overlay" />
        </div>
        <div className="laptop-base" />
      </div>
      <div className="device-phone">
        <div className="phone-speaker" />
        <div className="phone-content">
          <div className="phone-topline"><span>12:48</span><span>•••</span></div>
          <div className="phone-brand">SUNDAY <span>TABLE</span></div>
          <div className="phone-label">OUR MENU <span>↗</span></div>
          <img
            src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=500&q=80"
            alt=""
          />
          <strong>Truffle tagliatelle</strong>
          <div className="phone-food-meta"><span>Handmade pasta · 320g</span><b>₹420</b></div>
          <div className="phone-category"><span>Starters</span><span>Plates</span><span>Dessert</span></div>
        </div>
      </div>
      <div className="visual-note"><QrCode size={18} /><span>Scan. Browse.<br />Enjoy.</span></div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-dark" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="section-kicker section-kicker--light"><span /> DIGITAL, WITH INTENTION</div>
          <h1>Your business<br />deserves a <span>powerful</span><br />digital presence.</h1>
          <p>We design and develop modern websites and smart digital solutions that help businesses grow, connect with customers and stand out online.</p>
          <div className="hero-actions">
            <ButtonLink href="#contact">Start your project</ButtonLink>
            <a className="text-link text-link--light" href="#work">Explore our work <ArrowDownRight size={17} /></a>
          </div>
          <div className="hero-footnote"><span className="hero-footnote__line" /> Thoughtful digital experiences for ambitious businesses.</div>
        </div>
        <HeroVisual />
      </div>
      <a className="scroll-hint" href="#approach"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
    </section>
  );
}

function Approach() {
  return (
    <section className="approach section-paper" id="approach">
      <div className="approach-intro">
        <div className="section-kicker"><span /> THE RIGHT FOUNDATION</div>
        <h2>Good work starts<br />with <em>good thinking.</em></h2>
        <p>Digital should make running a business feel simpler, not more complicated. We bring the right craft, care, and perspective to every project.</p>
      </div>
      <div className="value-list">
        {values.map(({ icon: Icon, label }, index) => (
          <div className="value-item" key={label}>
            <span className="value-item__number">0{index + 1}</span>
            <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
            <span>{label}</span>
            <Check className="value-item__check" size={17} />
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({ kicker, title, highlight, text, dark = false }) {
  return (
    <div className={`section-heading${dark ? ' section-heading--dark' : ''}`}>
      <div className={`section-kicker${dark ? ' section-kicker--light' : ''}`}><span /> {kicker}</div>
      <h2>{title} {highlight && <em>{highlight}</em>}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Services() {
  return (
    <section className="services section-paper section-pad" id="services">
      <div className="services-top">
        <SectionHeading
          kicker="WHAT WE DO"
          title="Digital that works"
          highlight="for you."
          text="From your first website to your next big idea, we make the digital side of business feel clear and achievable."
        />
        <a className="text-link" href="#contact">Tell us what you need <ArrowUpRight size={16} /></a>
      </div>
      <div className="services-grid">
        {services.map(({ icon: Icon, number, title, description, detail }) => (
          <article className="service-card" key={number}>
            <div className="service-card__top"><span>{number}</span><Icon size={23} strokeWidth={1.6} /></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="service-card__bottom"><span>{detail}</span><a href="#contact" aria-label={`Learn more about ${title}`}><ArrowUpRight size={17} /></a></div>
          </article>
        ))}
      </div>
    </section>
  );
}

function MenuPhone() {
  const menuItems = [
    ['01', 'Burrata & heirloom tomato', '₹390'],
    ['02', 'Wild mushroom toast', '₹320'],
    ['03', 'Brown butter gnocchi', '₹460'],
  ];
  return (
    <div className="menu-phone">
      <div className="menu-phone__frame">
        <div className="menu-phone__island" />
        <div className="menu-phone__screen">
          <div className="menu-phone__status"><span>9:41</span><span>•••</span></div>
          <div className="restaurant-wordmark">THE <b>COMMON</b><br />TABLE<span>EST. 2019 · PUNE</span></div>
          <div className="menu-cover">
            <img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=760&q=82" alt="Fresh seasonal salad from The Common Table menu" />
            <span>SEASONAL MENU · VOL. 08</span>
          </div>
          <div className="menu-screen-title"><div><small>MADE WITH THE SEASON</small><h3>Something<br /><i>delicious.</i></h3></div><QrCode size={20} /></div>
          <div className="menu-tabs"><span>All</span><span>Small plates</span><span>Mains</span></div>
          <div className="menu-items">
            {menuItems.map(([n, name, price]) => <div className="menu-item" key={n}><span className="menu-item__number">{n}</span><span>{name}</span><b>{price}</b></div>)}
          </div>
          <div className="menu-phone__home" />
        </div>
      </div>
      <div className="qr-sticker"><QrCode size={42} strokeWidth={1.35} /><span>SCAN TO<br />EXPLORE</span></div>
    </div>
  );
}

function SmartMenu() {
  return (
    <section className="smart-menu section-dark" id="smart-menu">
      <div className="smart-menu__inner">
        <div className="smart-menu__visual">
          <div className="menu-visual-orbit" />
          <MenuPhone />
          <div className="menu-floating-card"><span className="menu-floating-card__icon"><Sparkles size={16} /></span><span>Update anytime.<br /><b>No reprints needed.</b></span></div>
        </div>
        <div className="smart-menu__copy">
          <div className="section-kicker section-kicker--light"><span /> A LITTLE MENU MAGIC</div>
          <h2>Goodbye traditional menus.<br /><em>Hello, a better experience.</em></h2>
          <p className="smart-menu__lead">A beautiful menu is part of the meal. Give your guests an easier way to explore—and give your team a simpler way to keep everything up to date.</p>
          <div className="menu-steps">
            {[
              'A guest scans your table QR code.',
              'Your menu opens instantly on their phone.',
              'They explore dishes, categories, and prices.',
              'You update items without printing a thing.',
            ].map((text, index) => (
              <div className="menu-step" key={text}><span>0{index + 1}</span><p>{text}</p></div>
            ))}
          </div>
          <ButtonLink href="#contact" variant="light">Get your digital menu</ButtonLink>
        </div>
      </div>
    </section>
  );
}

function ProjectPreview({ project }) {
  return (
    <div className={`project-preview project-preview--${project.style}`}>
      {project.style === 'restaurant' && (
        <>
          <div className="preview-header"><b>THE SUNDAY TABLE</b><span>MENU&nbsp;&nbsp; OUR STORY&nbsp;&nbsp; BOOK</span></div>
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80" alt="" />
          <div className="project-preview__shade" /><div className="restaurant-preview-copy"><small>FRESH FROM OUR KITCHEN</small><b>A little taste<br />of <i>the good life.</i></b><span>VIEW THE MENU ↗</span></div>
        </>
      )}
      {project.style === 'hotel' && (
        <>
          <img src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80" alt="" />
          <div className="hotel-preview-copy"><small>FIND YOUR QUIET</small><b>Somewhere<br />to <i>come back to.</i></b><span>DISCOVER FERN & FIELD&nbsp; ↗</span></div>
        </>
      )}
      {project.style === 'retail' && (
        <>
          <div className="retail-preview-bar">OBJECTS & ORIGIN <span>COLLECTION&nbsp;&nbsp; JOURNAL&nbsp;&nbsp; BAG (0)</span></div>
          <img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1000&q=80" alt="" />
          <div className="retail-preview-copy"><small>MADE TO BE KEPT</small><b>Everyday<br /><i>objects, rethought.</i></b><span>EXPLORE THE COLLECTION ↗</span></div>
        </>
      )}
      {project.style === 'studio' && (
        <>
          <div className="studio-preview-bar">STUDIO NORTH <span>WHAT WE DO&nbsp;&nbsp; OUR APPROACH&nbsp;&nbsp; CONTACT</span></div>
          <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80" alt="" />
          <div className="studio-preview-copy"><small>SPACE TO THINK</small><b>Work, with<br /><i>more meaning.</i></b><span>MEET YOUR NEW STUDIO&nbsp; ↗</span></div>
        </>
      )}
    </div>
  );
}

function Portfolio() {
  return (
    <section className="portfolio section-paper section-pad" id="work">
      <div className="portfolio-top">
        <SectionHeading
          kicker="A FEEL FOR THE POSSIBLE"
          title="Good ideas, made"
          highlight="real."
          text="A first look at how considered design and thoughtful technology can shape a business online."
        />
        <span className="demo-note"><span /> CONCEPT PROJECTS · NOT CLIENT WORK</span>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title}>
            <a className="project-card__preview" href="#contact" aria-label={`Discuss a ${project.type.toLowerCase()} like ${project.title}`}>
              <ProjectPreview project={project} />
              <span className="project-open"><ArrowUpRight size={18} /></span>
            </a>
            <div className="project-meta"><div><span>{project.category}</span><h3>{project.title}</h3></div><span className="project-type">0{index + 1} / {project.type}</span></div>
          </article>
        ))}
      </div>
      <div className="portfolio-note"><span className="portfolio-note__line" />These are illustrative concepts. We’ll add real client projects as they launch.</div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-paper" id="about">
      <div className="about-visual">
        <div className="about-image-wrap">
          <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=82" alt="A small creative team collaborating around a table" />
          <div className="about-image-label"><span>GOOD THINGS<br />ARE BUILT <i>TOGETHER.</i></span><ArrowUpRight size={18} /></div>
        </div>
        <div className="about-stamp"><span>BUILT ON<br />CURIOSITY<br /><b>✳</b><br />MADE WITH<br />PURPOSE</span></div>
      </div>
      <div className="about-copy">
        <div className="section-kicker"><span /> A NOTE ABOUT US</div>
        <h2>Technology meets<br /><em>creativity.</em></h2>
        <p className="about-lead">PlazmoraTech is a team passionate about helping businesses grow through modern technology and digital solutions.</p>
        <p>We believe a strong digital presence shouldn’t be out of reach. So we pair practical thinking with considered design to help businesses of every size feel at home online.</p>
        <div className="mission-grid">
          <div><span>OUR MISSION</span><p>To make professional digital solutions accessible to businesses of every size.</p></div>
          <div><span>OUR VISION</span><p>To become a trusted digital technology partner for businesses looking to grow in the digital world.</p></div>
        </div>
        <a className="team-placeholder" href="#contact"><span className="team-placeholder__icon">+</span><span><b>A good team is built together.</b><small>We’re growing. Say hello and get to know us.</small></span><ArrowUpRight size={17} /></a>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="process section-paper section-pad" id="process">
      <div className="process-heading">
        <SectionHeading
          kicker="A CLEAR WAY FORWARD"
          title="From first thought"
          highlight="to launch."
          text="No mystery, no unnecessary complexity. Just a collaborative process and good work at every step."
        />
        <span className="process-aside">GOOD PROJECTS<br />HAPPEN IN GOOD COMPANY.</span>
      </div>
      <div className="process-grid">
        {process.map(({ number, title, text }) => (
          <article className="process-card" key={number}>
            <div className="process-card__number">{number}<span><ArrowDownRight size={16} /></span></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setSubmitted(false);
      setError('Please complete all required fields with a valid email address before continuing.');
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const message = [
      'Hello PlazmoraTech Team!',
      '',
      'I would like to inquire about your services.',
      '',
      'Here are my details:',
      '',
      `Name: ${data.get('name')}`,
      `Business Name: ${data.get('business') || 'Not provided'}`,
      `Email: ${data.get('email')}`,
      `Phone Number: ${data.get('phone') || 'Not provided'}`,
      `Service Required: ${data.get('service')}`,
      '',
      'Project Description:',
      `${data.get('project')}`,
      '',
      'I am interested in discussing my project with your team.',
      '',
      'Looking forward to hearing from you.',
      '',
      'Thank you!',
    ].join('\n');

    try {
      window.open(`${whatsappUrl}${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
      setSubmitted(true);
      setError('');
      form.reset();
    } catch {
      setError('We couldn’t open WhatsApp. Please try again or use the contact details below.');
    }
  }

  return (
    <section className="contact section-paper" id="contact">
      <div className="contact-top">
        <div className="contact-intro">
          <div className="section-kicker"><span /> LET’S MAKE A START</div>
          <h2>Ready to take your<br />business <em>online?</em></h2>
          <p>Tell us what you’re working on. We’ll get back to you with a clear next step and a fresh perspective.</p>
          <div className="contact-prompt"><span className="contact-prompt__icon"><ArrowDownRight size={19} /></span><span>Every good project<br />starts with a conversation.</span></div>
        </div>
        <form className="contact-form" noValidate onSubmit={handleSubmit}>
          <div className="form-heading"><span>YOUR PROJECT, IN YOUR WORDS</span><small>* REQUIRED</small></div>
          <div className="form-row">
            <label>Your name *<input name="name" autoComplete="name" required placeholder="What should we call you?" /></label>
            <label>Business name<input name="business" autoComplete="organization" placeholder="Your business or brand" /></label>
          </div>
          <div className="form-row">
            <label>Email address *<input name="email" type="email" autoComplete="email" required placeholder="you@yourbusiness.com" /></label>
            <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="Include country code if possible" /></label>
          </div>
          <label>What can we help with? *
            <span className="select-wrap"><select name="service" required defaultValue=""><option value="" disabled>Choose a service</option><option>Restaurant QR menu</option><option>Business website</option><option>Hotel & hospitality website</option><option>E-commerce website</option><option>Digital catalogue</option><option>Website maintenance</option><option>Something else</option></select><ChevronDown size={16} /></span>
          </label>
          <label>A little about your project *<textarea name="project" required minLength="10" rows="3" placeholder="What are you hoping to make possible?" /></label>
          {error && <p className="form-feedback form-feedback--error" role="alert">{error}</p>}
          {submitted && <p className="form-feedback" role="status">Your message is ready in WhatsApp. Review it and press Send to send your enquiry.</p>}
          <div className="form-submit-row"><button className="button button--primary" type="submit"><span>Send your enquiry</span><ArrowRight size={16} /></button><span>Opens WhatsApp with your message<br />ready to send.</span></div>
        </form>
      </div>
      <div className="contact-details">
        <span>CONTACT DETAILS</span>
        <a href="mailto:plazmoratech@gmail.com">plazmoratech@gmail.com <ArrowUpRight size={15} /></a>
        <a href="tel:+919529571277"><Phone size={15} aria-hidden="true" /> +91 95295 71277</a>
        <a className="contact-details__location" href="https://maps.google.com/?q=Pune%2C%20Maharashtra%2C%20India" target="_blank" rel="noreferrer">
          <MapPin size={15} aria-hidden="true" /> Pune, Maharashtra, India
        </a>
        <a href="https://www.linkedin.com/in/plazmoratech/" target="_blank" rel="noreferrer">
          <Linkedin size={15} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
        </a>
        <a href="https://www.instagram.com/plazmoratech.in/" target="_blank" rel="noreferrer">
          <Instagram size={15} aria-hidden="true" /> @plazmoratech.in <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer section-dark">
      <div className="footer-main">
        <div className="footer-brand">
          <Logo footer />
          <p>Thoughtful websites and smart digital solutions for businesses ready to grow.</p>
          <span className="footer-tagline">Transforming businesses through technology.</span>
        </div>
        <div className="footer-links">
          <div><span>EXPLORE</span><a href="#services">Services</a><a href="#work">Our work</a><a href="#about">About us</a><a href="#process">Our process</a></div>
          <div><span>WHAT WE DO</span><a href="#smart-menu">QR menu websites</a><a href="#services">Business websites</a><a href="#services">E-commerce</a><a href="#services">Website care</a></div>
          <div><span>SAY HELLO</span><a href="mailto:plazmoratech@gmail.com">Email us <ArrowUpRight size={13} /></a><a href={whatsappUrl + encodeURIComponent('Hello PlazmoraTech!')} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13} /></a><a href="https://www.linkedin.com/in/plazmoratech/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a><a href="https://www.instagram.com/plazmoratech.in/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a><a href="#contact">Start a project <ArrowUpRight size={13} /></a></div>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} PlazmoraTech. All rights reserved.</span><span>MADE WITH <i>INTENTION</i> &nbsp;·&nbsp; <a href="#home">BACK TO TOP ↑</a></span></div>
    </footer>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Approach />
        <Services />
        <SmartMenu />
        <Portfolio />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
