import Link from 'next/link';
import { Subpage } from '../subpage';

export default function WellnessPage() {
  return <Subpage eyebrow="WEALTH HUB / WELLNESS" title="Explore wellness with" accent="clear information." intro="A dedicated place to discover the NeoLife wellness range, review verified product information and ask about availability and current prices.">
    <div className="wellness-notice"><span>PRODUCT CATALOGUE</span><h2>Catalogue setup is the next step.</h2><p>We are preparing the product catalogue using authorised product materials. Individual product names, images, ingredients and descriptions will be added only after their details are verified. Prices are not displayed publicly; request current prices through WhatsApp.</p><a className="btn btn-gold" href="https://wa.me/message/VVH53GFF2QM2I1" target="_blank" rel="noreferrer">Ask about wellness products</a></div>
    <div className="sub-grid"><article className="sub-card"><span>01 / PRODUCT DETAILS</span><h2>Verified information</h2><p>Product descriptions and ingredient information will be based on authorised materials, not invented claims.</p></article><article className="sub-card"><span>02 / RESPONSIBLE GUIDANCE</span><h2>Wellness, not diagnosis</h2><p>Product information is general in nature. Supplements are not presented as cures or substitutes for medical care.</p></article><article className="sub-card"><span>03 / PRICING</span><h2>Request current prices</h2><p>Contact Wealth Hub on WhatsApp for current prices, availability and ordering information.</p></article></div>
  </Subpage>;
}
