import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export function Subpage({ eyebrow, title, accent, intro, children }: { eyebrow: string; title: string; accent: string; intro: string; children: React.ReactNode }) {
  return <main className="subpage">
    <header className="header sub-header">
      <Link className="brand" href="/"><Image src="/wealth-hub-logo.png" alt="Wealth Hub" width={74} height={74}/><span>WEALTH <b>HUB</b></span></Link>
      <nav className="sub-nav"><Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/portfolio">Portfolio</Link><Link href="/wellness">Wellness</Link><Link href="/contact">Contact</Link></nav>
      <Link className="header-cta" href="/contact">Start a project <ArrowUpRight size={15}/></Link>
    </header>
    <section className="sub-hero">
      <div className="section-kicker">{eyebrow}</div>
      <h1>{title}<br/><em>{accent}</em></h1>
      <p>{intro}</p>
      <Link className="under-link" href="/"><ArrowLeft size={15}/> Back to homepage</Link>
    </section>
    <section className="sub-content">{children}</section>
    <footer className="footer sub-footer"><Link className="footer-brand" href="/"><Image src="/wealth-hub-logo.png" alt="Wealth Hub" width={48} height={48}/><span>WEALTH <b>HUB</b></span></Link><p>Technology and digital solutions for forward movement.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} Wealth Hub. All rights reserved.</span><span>BUILT FOR WHAT'S NEXT.</span></div></footer>
  </main>;
}
