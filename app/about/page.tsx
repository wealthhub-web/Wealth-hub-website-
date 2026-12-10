import Link from 'next/link';
import { Subpage } from '../subpage';

export default function AboutPage() {
  return <Subpage eyebrow="WEALTH HUB / ABOUT" title="A connected hub for" accent="progress and possibility." intro="Wealth Hub brings technology and digital solutions together with a separate wellness product experience, under one considered brand.">
    <div className="sub-grid">
      <article className="sub-card"><span>01 / OUR FOCUS</span><h2>Technology first.</h2><p>Our primary focus is helping businesses strengthen their digital presence through websites, search visibility, business profiles, design and social media support.</p></article>
      <article className="sub-card"><span>02 / WELLNESS</span><h2>A dedicated second division.</h2><p>Our wellness collection gives visitors a place to explore product information and make enquiries. Product information will be published only when verified against authorised product materials.</p></article>
      <article className="sub-card"><span>03 / HOW WE WORK</span><h2>Remote, clear and practical.</h2><p>We work with clients remotely and aim to make each enquiry straightforward, from the first conversation to the next step.</p></article>
    </div>
    <div className="sub-cta"><h2>Have something in mind?</h2><Link className="btn btn-gold" href="/contact">Talk to Wealth Hub</Link></div>
  </Subpage>;
}
