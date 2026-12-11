import { Subpage } from '../subpage';
import Image from 'next/image';

const seo = Array.from({length:12},(_,i)=>`/portfolio/seo/image_${String(i+1).padStart(2,'0')}.webp`);
const gbp = ['/portfolio/gbp/image_01.webp','/portfolio/gbp/image_06.webp'];
const websites = [
 ['Landscaping','True Earth Landscapes','https://trueearth.ca/'],
 ['Landscaping','GreenThumb','https://www.greenthumb.co.uk/'],
 ['Roofing','Tecta America','https://www.tectaamerica.com/'],
 ['Roofing','Aurora Roofing Systems','https://auroraroofingsystems.com/'],
 ['Renovations','Corella Construction','https://www.corellaconstruction.co.uk/renovations/'],
 ['Renovations','Australian Renovation Professionals','https://australianrenovation.com.au/'],
 ['HVAC','Franklin HVAC','https://franklinhvac.com.au/'],
 ['HVAC','Chicago Comfort HVAC Services','https://www.chicagocomforthvac.com/'],
 ['Dental','Denticare','https://denticare.com.sg/'],
 ['Dental','Smile Dental','https://www.smiledental.co.nz/'],
 ['Swimming pools','Prime Pool Co','https://www.primepoolco.com.au/'],
 ['Swimming pools','Mondial Piscine','https://www.mondial-piscine.eu/en/'],
 ['Pest control','Debugged Pest Control','https://debugged.au/booking/'],
 ['Pest control','The Specialists','https://www.thespecialists.co.za/pest-control/'],
 ['Auto detailing','Definitive Automotive Detailing','https://www.definitiveautomotivedetailing.ca/'],
 ['Auto detailing','Xclusive Detailing Customs','https://www.xdcustoms.com/'],
 ['Wedding photography','Two Mann Studios','https://twomann.com/'],
 ['Wedding photography','Studio Williams','https://www.studiowilliams.uk/'],
 ['Kitchens','Ronbow','https://www.ronbow.com/'],
 ['Kitchens','Bespoke UK','https://bespoke-uk.com/']
];

export default function PortfolioPage(){return <Subpage eyebrow="WEALTH HUB / PORTFOLIO" title="Proof, practice and" accent="digital thinking." intro="Explore SEO evidence, selected Google Business Profile dashboard examples and responsive website references. External website examples are shown as design references, not claimed as Wealth Hub client projects.">
 <div className="portfolio-intro"><span>01 / SEARCH VISIBILITY</span><h2>SEO work & reporting</h2><p>Examples from the supplied SEO screenshot set. Business names and performance outcomes are not attributed where the screenshots alone do not establish ownership or context.</p></div>
 <div className="evidence-grid">{seo.map((src,i)=><a className="evidence-shot" href={src} target="_blank" key={src}><Image src={src} alt={`SEO evidence screenshot ${i+1}`} width={600} height={420}/><span>SEO EVIDENCE · ${String(i+1).padStart(2,'0')}</span></a>)}</div>
 <div className="portfolio-intro"><span>02 / GOOGLE BUSINESS PROFILE</span><h2>Profile dashboard examples</h2><p>Only the supplied screenshots that show the Google Business Profile management dashboard are retained here. Generic graphics and promotional images have been removed.</p></div>
 <div className="evidence-grid">{gbp.map((src,i)=><a className="evidence-shot" href={src} target="_blank" key={src}><Image src={src} alt={`Google Business Profile dashboard screenshot ${i===0?1:6}`} width={600} height={420}/><span>GBP DASHBOARD · ${i===0?'01':'06'}</span></a>)}</div>
 <div className="portfolio-intro"><span>03 / RESPONSIVE WEBSITE SHOWCASE</span><h2>Website design references</h2><p>Each project is presented in a desktop browser frame with tablet and mobile previews. These are live external reference websites; some sites may block embedded previews, in which case use the open-website link.</p></div>
 <div className="website-showcase">{websites.map(([industry,name,url],i)=><article className="website-project" key={url}>
   <div className="website-project-head"><div><span>{industry.toUpperCase()} / WEBSITE REFERENCE {String(i+1).padStart(2,'0')}</span><h3>{name}</h3></div><a href={url} target="_blank" rel="noreferrer">Open website ↗</a></div>
   <div className="device-stage"><div className="desktop-device"><div className="browser-bar"><i/><i/><i/><span>{url.replace(/^https?:\/\//,'')}</span></div><iframe src={url} title={`${name} desktop website preview`} loading="lazy" /></div><div className="mobile-device"><div className="mobile-speaker"/><iframe src={url} title={`${name} mobile website preview`} loading="lazy"/></div></div>
   <div className="device-labels"><span>DESKTOP PREVIEW</span><span>RESPONSIVE VIEW</span><span>MOBILE PREVIEW</span></div>
 </article>)}</div>
 <div className="sub-cta"><h2>Have a project in mind?</h2><p>Let's discuss what your business needs and how Wealth Hub can help.</p><a className="btn btn-gold" href="/contact">Start a conversation</a></div>
 </Subpage>}
