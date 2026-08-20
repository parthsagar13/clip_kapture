'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Mail,
  Menu,
  Play,
  X,
} from 'lucide-react';

type VideoItem = {
  label: string;
  title: string;
  subtitle: string;
  meta: string;
  poster: string;
  video: string;
  number?: string;
  wide?: boolean;
};

const images = {
  hero: '/hero.png',
  couple: 'https://images.pexels.com/photos/38823745/pexels-photo-38823745.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1800',
  portrait: 'https://images.pexels.com/photos/38445874/pexels-photo-38445874.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900',
  dance: 'https://images.pexels.com/photos/6266941/pexels-photo-6266941.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1800',
  ceremony: 'https://images.pexels.com/photos/25677252/pexels-photo-25677252.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1800',
  veil: 'https://images.pexels.com/photos/32495457/pexels-photo-32495457.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900',
  outdoor: 'https://images.pexels.com/photos/34603102/pexels-photo-34603102.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1800',
};

const px = (id: string, file: string) =>
  `https://videos.pexels.com/video-files/${id}/${file}_640_360_30fps.mp4`;

const projects: VideoItem[] = [
  { number: '01', label: 'Wedding', title: 'Aarav & Anika', subtitle: 'The wedding film', meta: 'Wedding · Ahmedabad', poster: images.couple, video: px('34506421', '14620234'), wide: true },
  { number: '02', label: 'Sangeet', title: 'Saanvi & Rohan', subtitle: 'A celebration in colour', meta: 'Sangeet · Jaipur', poster: images.dance, video: px('34506424', '14620213'), wide: false },
  { number: '03', label: 'Wedding', title: 'The Kapoor celebration', subtitle: 'Every frame, a feeling', meta: 'Wedding · Udaipur', poster: images.ceremony, video: px('34506430', '14620266'), wide: true },
];

const highlights: VideoItem[] = [
  { label: 'Haldi', title: 'The Haldi morning', subtitle: 'Golden light, golden skin', meta: 'Pre-wedding · Ahmedabad', poster: images.outdoor, video: px('34506429', '14620284') },
  { label: 'The vows', title: 'The vows', subtitle: 'Two lives, one promise', meta: 'Ceremony · Udaipur', poster: images.veil, video: px('34519894', '14625941') },
  { label: 'Sangeet', title: 'Sangeet night', subtitle: 'Dance, music and joy', meta: 'Sangeet · Jaipur', poster: images.dance, video: px('34506424', '14620213') },
  { label: 'Reception', title: 'The reception', subtitle: 'A grand finale', meta: 'Reception · Mumbai', poster: images.couple, video: px('34506421', '14620234') },
];

const clips: VideoItem[] = [
  { label: 'First look', title: 'The first look', subtitle: 'A moment suspended in time', meta: 'Wedding · Goa', poster: images.couple, video: px('34506422', '14620274') },
  { label: 'Mandap', title: 'Around the mandap', subtitle: 'Sacred fire, sacred vows', meta: 'Ceremony · Ahmedabad', poster: images.ceremony, video: px('34506431', '14620212') },
  { label: 'Vidaai', title: 'The vidaai', subtitle: 'Tears, laughter and goodbye', meta: 'Reception · Udaipur', poster: images.veil, video: px('34506432', '14620237') },
  { label: 'Dance', title: 'Celebration dance', subtitle: 'Every step a story', meta: 'Sangeet · Jaipur', poster: images.dance, video: px('34506429', '14620284') },
];

const showreelVideo = px('34506430', '14620266');

const services = ['Wedding films', 'Pre-wedding films', 'Event cinematography', 'Highlight films', 'Social media content'];

function VideoPreview({
  src, poster, alt, className, autoPlay = false,
}: {
  src: string; poster: string; alt: string; className?: string; autoPlay?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (autoPlay) video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [autoPlay]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      preload="metadata"
      muted
      loop
      playsInline
      aria-label={alt}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<VideoItem | null>(null);
  const [testimonial, setTestimonial] = useState(0);
  const testimonials = [
    { quote: 'Watching our wedding film felt like reliving the entire day all over again.', name: 'A & A', detail: 'The wedding film' },
    { quote: 'They found the quiet moments we did not even know were happening. Pure magic.', name: 'S & R', detail: 'The celebration film' },
  ];

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1900);
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((element) => reveal.observe(element));
    return () => {
      window.clearTimeout(timer);
      reveal.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedMedia || menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedMedia, menuOpen]);

  useEffect(() => {
    if (!selectedMedia) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelectedMedia(null); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selectedMedia]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="studio-shell">
      <div className={`loader ${loaded ? 'loader--out' : ''}`} aria-hidden={loaded}>
        <img src="logo/logo.PNG" alt="Clip Kapture Studio" className="loader-logo" />
        <div className="loader-rule"><span /></div>
        <p>Wedding films · Events · Stories</p>
      </div>

      <header className="site-nav">
        <button className="brand-mark" onClick={() => scrollTo('top')} aria-label="Back to top">
          <img src="logo/logo.PNG" alt="Clip Kapture Studio" />
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          <button onClick={() => scrollTo('work')}>Work</button>
          <button onClick={() => scrollTo('clips')}>Clips</button>
          <button onClick={() => scrollTo('about')}>About</button>
          <button onClick={() => scrollTo('services')}>Services</button>
          <button onClick={() => scrollTo('contact')} className="nav-contact">Book your date <ArrowUpRight size={14} /></button>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={22} /></button>
      </header>

      {menuOpen && <div className="mobile-menu">
        <div className="mobile-menu-top"><span>Menu</span><button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={24} /></button></div>
        <div className="mobile-links">
          {[['work', 'Work'], ['clips', 'Clips'], ['about', 'About'], ['services', 'Services'], ['contact', 'Contact']].map(([id, label], index) => <button key={id} onClick={() => scrollTo(id)}><span>0{index + 1}</span>{label}</button>)}
        </div>
        <p>We clip moments, you kapture memories.</p>
      </div>}

      <section id="top" className="hero-section">
        <div className="hero-media" style={{ backgroundImage: `url(${images.hero})` }} />
        <div className="hero-shade" />
        <div className="hero-content hero-content--artwork">
          <p className="eyebrow fade-up">Wedding films <i /> Events <i /> Stories</p>
          <div className="hero-actions fade-up delay-1"><button className="button button-light" onClick={() => scrollTo('work')}>Explore our work <ArrowDown size={16} /></button><button className="text-link" onClick={() => scrollTo('contact')}>Book your date <ArrowUpRight size={15} /></button></div>
        </div>
        <div className="hero-foot"><span>01 / 05</span><span className="scroll-prompt">Scroll to explore <ArrowDown size={14} /></span><span>Ahmedabad · India</span></div>
      </section>

      <section className="intro-section reveal">
        <div className="section-label"><span>01</span><span>Our approach</span></div>
        <div className="intro-copy"><p className="eyebrow">A little bit of light</p><h2>We turn fleeting<br /><span className="serif italic">moments into forever.</span></h2><p className="body-copy">The little glances. The unplanned laughter. The people who make your story yours. We film with the intention of making you feel it all again — not just remember it.</p></div>
        <div className="intro-aside"><span className="line" /><p>Films with feeling,<br />made to last.</p></div>
      </section>

      <section id="work" className="work-section section-dark">
        <div className="section-heading reveal"><div className="section-label"><span>02</span><span>Selected work</span></div><h2>Featured<br /><span className="serif italic">stories.</span></h2><p>Celebrations, stories and moments<br className="desktop-only" /> we&apos;ve been trusted to preserve.</p></div>
        <div className="projects-list">
          {projects.map((project, index) => (
            <article className={`project reveal ${project.wide ? 'project-wide' : 'project-offset'}`} key={project.number ?? index} onClick={() => setSelectedMedia(project)}>
              <div className="project-image-wrap">
                <VideoPreview src={project.video} poster={project.poster} alt={`${project.title} wedding film`} className="project-video" autoPlay />
                <span className="project-play"><Play size={14} fill="currentColor" /></span>
              </div>
              <div className="project-info"><span>{project.number ?? `0${index + 1}`}</span><div><h3>{project.title}</h3><p>{project.subtitle}</p></div><span className="project-meta">{project.meta}</span></div>
            </article>
          ))}
        </div>
        <div className="view-all reveal"><span>More stories coming soon</span><div className="short-line" /></div>
      </section>

      <section className="statement-section reveal"><p className="eyebrow">The in-between</p><h2>The best moments<br /><span className="serif italic">aren&apos;t planned.</span></h2><div className="statement-bottom"><span>They&apos;re felt.</span><ArrowDown size={18} /></div></section>

      <section className="highlights-section section-dark">
        <div className="section-heading split-heading reveal"><div><div className="section-label"><span>03</span><span>Short films</span></div><h2>Moments<br /><span className="serif italic">that move.</span></h2></div><p>Little windows into the celebrations<br />we&apos;ve had the privilege to film.</p></div>
        <div className="highlight-grid">
          {highlights.map((item, index) => (
            <button className={`highlight-card reveal delay-${(index % 4) + 1}`} key={item.label} onClick={() => setSelectedMedia(item)}>
              <VideoPreview src={item.video} poster={item.poster} alt={`${item.label} wedding moment`} className="highlight-video" autoPlay />
              <span className="highlight-overlay" />
              <span className="highlight-number">0{index + 1}</span>
              <span className="highlight-label">{item.label}<Play size={13} fill="currentColor" /></span>
            </button>
          ))}
        </div>
      </section>

      <section className="showreel-section reveal">
        <div className="showreel-bg"><VideoPreview src={showreelVideo} poster={images.dance} alt="Showreel background" className="showreel-video" autoPlay /></div>
        <div className="showreel-shade" />
        <div className="showreel-content"><p className="eyebrow">Our showreel · 2026</p>
          <button className="reel-button" onClick={() => setSelectedMedia({ label: 'Showreel', title: 'Clip Kapture Studio', subtitle: 'Showreel 2026', meta: 'Wedding films · Events', poster: images.dance, video: showreelVideo })}><Play size={20} fill="currentColor" /><span>Play film</span></button>
          <h2>A feeling<br /><span className="serif italic">you can keep.</span></h2>
        </div>
        <span className="reel-caption">02:14 / Sound on</span>
      </section>

      <section id="clips" className="clips-section">
        <div className="section-heading reveal"><div className="section-label"><span>04</span><span>Video clips</span></div><h2>Films in<br /><span className="serif italic">motion.</span></h2><p>Short cinematic clips from the celebrations<br className="desktop-only" /> we&apos;ve had the honour to film.</p></div>
        <div className="clips-grid">
          {clips.map((clip, index) => (
            <article className={`clip-card reveal delay-${(index % 4) + 1}`} key={clip.title} onClick={() => setSelectedMedia(clip)}>
              <div className="clip-video-wrap">
                <VideoPreview src={clip.video} poster={clip.poster} alt={clip.title} className="clip-video" autoPlay />
                <span className="clip-play"><Play size={16} fill="currentColor" /></span>
                <span className="clip-tag">{clip.label}</span>
              </div>
              <div className="clip-info"><h3>{clip.title}</h3><p>{clip.meta}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="section-label reveal"><span>05</span><span>Behind the camera</span></div>
        <div className="about-layout"><div className="about-image reveal"><img src={images.portrait} alt="Founder and filmmaker portrait placeholder" /><span>Founder portrait<br />coming soon</span></div><div className="about-copy reveal"><p className="eyebrow">The person behind the frame</p><h2>More than<br /><span className="serif italic">a camera.</span></h2><p className="body-copy">Clip Kapture Studio is built on a simple belief: the most powerful films are the ones that feel like you. Thoughtful, honest and deeply personal — made with care from the first frame to the last.</p><div className="about-details"><span>Clip Kapture Studio</span><span>Based in India · Available worldwide</span></div></div></div>
      </section>

      <section id="services" className="services-section section-dark"><div className="section-heading reveal"><div className="section-label"><span>06</span><span>What we create</span></div><h2>Made for<br /><span className="serif italic">your kind of story.</span></h2></div><div className="service-list">{services.map((service, index) => <button className="service-row reveal" key={service}><span>0{index + 1}</span><strong>{service}</strong><ArrowUpRight size={20} /></button>)}</div></section>

      <section className="testimonial-section reveal"><div className="section-label"><span>07</span><span>Words from our couples</span></div><div className="testimonial-main"><div className="quote-mark">“</div><blockquote>{testimonials[testimonial].quote}</blockquote><div className="testimonial-author"><span>— {testimonials[testimonial].name}</span><small>{testimonials[testimonial].detail}</small></div><div className="testimonial-controls"><button onClick={() => setTestimonial((testimonial - 1 + testimonials.length) % testimonials.length)} aria-label="Previous testimonial"><ChevronLeft size={18} /></button><span>0{testimonial + 1} / 0{testimonials.length}</span><button onClick={() => setTestimonial((testimonial + 1) % testimonials.length)} aria-label="Next testimonial"><ChevronRight size={18} /></button></div></div></section>

      <section id="contact" className="contact-section" style={{ backgroundImage: `url(${images.hero})` }}><div className="contact-shade" /><div className="contact-content reveal"><p className="eyebrow">Your next chapter</p><h2>Let&apos;s make<br /><span className="serif italic">your story timeless.</span></h2><div className="contact-actions"><button className="button button-light" onClick={() => window.location.href = 'mailto:hello@clipkapture.com'}>Start a conversation <ArrowUpRight size={16} /></button><span>We&apos;d love to hear what you&apos;re planning.</span></div></div><div className="contact-foot"><span>hello@clipkapture.com</span><span>WhatsApp · Instagram</span></div></section>

      <footer className="site-footer"><div className="footer-brand"><img src="logo/logo.PNG" alt="Clip Kapture Studio" /><p>We clip moments,<br />you kapture memories.</p></div><div className="footer-links"><div><span>Explore</span><button onClick={() => scrollTo('work')}>Work</button><button onClick={() => scrollTo('clips')}>Clips</button><button onClick={() => scrollTo('about')}>About</button><button onClick={() => scrollTo('services')}>Services</button></div><div><span>Connect</span><a href="mailto:hello@clipkapture.com"><Mail size={14} /> Email</a><a href="#contact"><Instagram size={14} /> Instagram</a></div></div><div className="footer-bottom"><span>© 2026 Clip Kapture Studio</span><span>Crafted with feeling</span></div></footer>

      {selectedMedia && (
        <div className="media-modal" role="dialog" aria-modal="true" aria-label={`${selectedMedia.title} film preview`} onClick={() => setSelectedMedia(null)}>
          <button className="modal-close" onClick={() => setSelectedMedia(null)} aria-label="Close preview"><X size={22} /></button>
          <div className="modal-content" onClick={(event) => event.stopPropagation()}>
            <video src={selectedMedia.video} poster={selectedMedia.poster} controls autoPlay loop playsInline className="modal-video" aria-label={selectedMedia.title} />
            <div className="modal-caption"><span>{selectedMedia.title}</span><span>{selectedMedia.meta}</span></div>
          </div>
        </div>
      )}
    </main>
  );
}
