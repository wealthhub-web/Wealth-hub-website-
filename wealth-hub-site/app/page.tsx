'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Bot, Globe2, Menu, Mic, X, Zap } from 'lucide-react';

const services = [
  { n: '01', title: 'Website design & redesign', desc: 'Purpose-built websites that make your business easier to trust, understand and contact.' },
  { n: '02', title: 'Search engine optimisation', desc: 'Improve your visibility and help the right people discover your business online.' },
  { n: '03', title: 'Google Business Profile', desc: 'Set up and optimise your business presence on Google Search and Maps.' },
  { n: '04', title: 'Branding & graphic design', desc: 'Clear, consistent visual identities and creative assets for your business.' },
  { n: '05', title: 'Social media management', desc: 'A more intentional and consistent presence across your social platforms.' },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [formState, setFormState] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: 'Website design', message: '' });

  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function enableVoice() {
    setVoiceEnabled(true);
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance('Welcome to Wealth Hub. We deliver technology and digital solutions that help businesses grow. You can explore our services, view our work, or discover our wellness collection. How may I assist you today?');
      utterance.rate = 0.94;
      utterance.pitch = 0.9;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setFormState('');
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      setFormState(result.message || result.error || 'We could not submit your enquiry. Please try again.');
      if (result.ok) setForm({ name: '', email: '', phone: '', interest: 'Website design', message: '' });
    } catch {
      setFormState('We could not connect to the enquiry service. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  }

  const closeMenu = () => setMenuOpen(false);
  return <main>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="header">
      <a className="brand" href="#home" aria-label="Wealth Hub home"><Image src="/wealth-hub-logo.png" alt="Wealth Hub" width={74} height={74} priority/><span>WEALTH <b>HUB</b></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#home" onClick={closeMenu}>Home</a><a href="/about" onClick={closeMenu}>About</a><a href="/services" onClick={closeMenu}>Services</a><a href="/portfolio" onClick={closeMenu}>Portfolio</a><a href="#work" onClick={closeMenu}>Our approach</a><a href="/wellness" onClick={closeMenu}>Wellness</a><a href="/contact" onClick={closeMenu}>Contact</a>
      </nav>
      <a className="header-cta" href="/contact">Start a project <ArrowUpRight size={15}/></a>
      <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero" id="home">
      <div className="hero-grid"/>
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line"/> TECHNOLOGY · DIGITAL GROWTH · WELLNESS</div>
        <h1>Build with clarity.<br/><em>Grow with purpose.</em></h1>
        <p className="hero-lead">We bring thoughtful technology and digital solutions together to help businesses move forward with confidence.</p>
        <div className="hero-actions"><a className="btn btn-gold" href="#services">Explore what we do <ArrowRight size={17}/></a><a className="text-link" href="#about">Discover Wealth Hub <ArrowDown size={15}/></a></div>
        <div className="hero-foot"><span><i/> REMOTE-FIRST SERVICES</span><span><Globe2 size={14}/> WORKING WORLDWIDE</span></div>
      </div>
      <div className="hero-art" aria-hidden="true"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="gold-core"><div className="core-inner">WH</div></div><div className="art-label label-top">IDEAS INTO IMPACT</div><div className="art-label label-bottom">A CLEARER WAY FORWARD</div><div className="spark spark-a"/><div className="spark spark-b"/></div>
      <div className="scroll-note">SCROLL TO EXPLORE <span/></div>
    </section>

    <section className="intro section" id="about"><div className="section-kicker reveal">01 / ABOUT WEALTH HUB</div><div className="intro-layout"><h2 className="reveal">More than a service.<br/><em>A growth partner.</em></h2><div className="intro-text reveal"><p>Wealth Hub is a technology and digital solutions brand focused on helping businesses strengthen how they show up, connect with customers and grow online.</p><p>Alongside our technology services, we are building a dedicated wellness experience to make product discovery and enquiries simple.</p><a className="under-link" href="#contact">Let's talk about your goals <ArrowUpRight size={16}/></a></div></div><div className="stat-strip reveal"><div><strong>01</strong><span>One connected hub</span></div><div><strong>05+</strong><span>Digital service areas</span></div><div><strong>Global</strong><span>Remote delivery</span></div></div></section>

    <section className="services section" id="services"><div className="section-top"><div><div className="section-kicker reveal">02 / WHAT WE DO</div><h2 className="reveal">Digital solutions<br/><em>with direction.</em></h2></div><p className="section-aside reveal">The right digital foundation can make it easier for people to find you, understand your value and take the next step.</p></div><div className="service-list">{services.map(s => <article className="service-row reveal" key={s.n}><span className="service-num">{s.n}</span><h3>{s.title}</h3><p>{s.desc}</p><ArrowUpRight className="service-arrow"/></article>)}</div></section>

    <section className="statement section" id="work"><div className="statement-glow"/><div className="section-kicker reveal">03 / OUR APPROACH</div><h2 className="reveal">Good digital work<br/>should feel <em>effortless.</em></h2><p className="reveal">We start by understanding what you need to achieve, then shape a practical solution around your business, your audience and your next stage of growth.</p><a className="btn btn-outline reveal" href="#contact">Tell us what you're building <ArrowUpRight size={16}/></a></section>

    <section className="wellness section" id="wellness"><div className="wellness-copy"><div className="section-kicker reveal">04 / WELLNESS COLLECTION</div><div className="wellness-mark reveal">W<span>+</span></div><h2 className="reveal">Make room for<br/><em>wellbeing.</em></h2><p className="reveal">Explore our wellness product collection, learn about product ingredients and request current prices directly. Product information is provided for general information and is not a substitute for professional medical advice.</p><a className="btn btn-gold reveal" href="https://wa.me/message/VVH53GFF2QM2I1" target="_blank" rel="noreferrer">Enquire about wellness products <ArrowUpRight size={16}/></a></div><div className="wellness-visual reveal"><div className="wellness-ring ring-one"/><div className="wellness-ring ring-two"/><div className="wellness-center"><span>WELLNESS</span><strong>W</strong><small>BY WEALTH HUB</small></div><span className="visual-caption">A MORE CONSIDERED ROUTINE</span></div></section>

    <section className="contact section" id="contact"><div className="section-kicker reveal">05 / LET'S CONNECT</div><div className="contact-layout"><div className="contact-copy reveal"><h2>What's next<br/>for <em>your business?</em></h2><p>Tell us a little about what you have in mind. We'll take it from there.</p><div className="contact-detail"><span>EMAIL</span><a href="mailto:wealthtech94@gmail.com">wealthtech94@gmail.com</a></div><div className="contact-detail"><span>WHATSAPP</span><a href="https://wa.me/message/VVH53GFF2QM2I1" target="_blank" rel="noreferrer">Chat with Wealth Hub <ArrowUpRight size={14}/></a></div></div><form className="contact-form reveal" onSubmit={handleSubmit}><div className="form-row"><label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/></label><label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label></div><div className="form-row"><label>Phone / WhatsApp<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Your number"/></label><label>I'm interested in<select value={form.interest} onChange={e=>setForm({...form,interest:e.target.value})}><option>Website design</option><option>SEO</option><option>Google Business Profile</option><option>Branding & graphic design</option><option>Social media management</option><option>Wellness products</option><option>Other enquiry</option></select></label></div><label>Tell us about your project<textarea required rows={4} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="A few details about what you need..."/></label><button className="btn btn-gold form-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send enquiry'} <ArrowUpRight size={16}/></button>{formState && <p className="form-note">{formState}</p>}<small>By submitting, you agree that Wealth Hub may contact you about this enquiry. Your details will only be used to respond to your request.</small></form></div></section>

    <footer className="footer"><a className="footer-brand" href="#home"><Image src="/wealth-hub-logo.png" alt="Wealth Hub" width={56} height={56}/><span>WEALTH <b>HUB</b></span></a><p>Technology and digital solutions for forward movement.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} Wealth Hub. All rights reserved.</span><span>BUILT FOR WHAT'S NEXT.</span></div></footer>

    <button className="assistant-launch" onClick={()=>setVoiceOpen(!voiceOpen)} aria-label="Open Wealth Hub assistant"><span className="assistant-pulse"/><Bot size={21}/><span>WEALTH AI</span></button>
    {voiceOpen && <div className="assistant-panel"><div className="assistant-head"><div><span className="live-dot"/> WEALTH HUB AI <small>PREMIUM DIGITAL RECEPTIONIST</small></div><button onClick={()=>setVoiceOpen(false)} aria-label="Close assistant"><X size={18}/></button></div><div className="assistant-body"><div className="assistant-orb"><span/><span/><span/></div><h3>Welcome to Wealth Hub.</h3><p>I'm your digital assistant. I can help you explore our services, wellness collection or contact options.</p><button className="btn btn-gold" onClick={enableVoice}><Mic size={16}/>{voiceEnabled ? 'Play welcome again' : 'Enable voice welcome'}</button><div className="assistant-shortcuts"><a href="#services" onClick={()=>setVoiceOpen(false)}>Explore services <ArrowUpRight size={13}/></a><a href="#wellness" onClick={()=>setVoiceOpen(false)}>Wellness collection <ArrowUpRight size={13}/></a><a href="#contact" onClick={()=>setVoiceOpen(false)}>Contact us <ArrowUpRight size={13}/></a></div><small>Voice conversations and intelligent answers will be connected to the live AI service during integration.</small></div></div>}
  </main>;
}
