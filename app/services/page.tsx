import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Subpage } from '../subpage';

const items = [
  ['01', 'Website design & redesign', 'Responsive websites designed to explain your offer clearly, build confidence and make it easy for customers to take action.'],
  ['02', 'Search engine optimisation', 'Practical SEO foundations and ongoing improvements to help relevant customers discover your business.'],
  ['03', 'Google Business Profile', 'Profile setup and optimisation to strengthen how eligible local businesses appear across Google Search and Maps.'],
  ['04', 'Branding & graphic design', 'Consistent visual assets and brand presentation for digital platforms and business communication.'],
  ['05', 'Social media management', 'Structured content and account support to help your business maintain a clearer, more consistent online presence.'],
];
export default function ServicesPage() {
  return <Subpage eyebrow="WEALTH HUB / TECHNOLOGY" title="Digital services with" accent="a clear purpose." intro="Technology and digital growth services for businesses, delivered remotely. Tell us what you are working towards and we can discuss a practical next step.">
    <div className="service-list sub-service-list">{items.map(([n, title, desc]) => <article className="service-row" key={n}><span className="service-num">{n}</span><h3>{title}</h3><p>{desc}</p><Link href="/contact" aria-label={`Enquire about ${title}`}><ArrowUpRight className="service-arrow"/></Link></article>)}</div>
    <div className="sub-cta"><h2>Not sure what your business needs?</h2><p>Send us a short description and we'll help identify a suitable starting point.</p><Link className="btn btn-gold" href="/contact">Discuss your project</Link></div>
  </Subpage>;
}
