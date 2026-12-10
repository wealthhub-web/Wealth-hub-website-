import { Subpage } from '../subpage';
import ProductCatalogue from './ProductCatalogue';
export default function WellnessPage() {
  return <Subpage eyebrow="WEALTH HUB / WELLNESS" title="Explore wellness with" accent="clear information." intro="Browse the NeoLife Nigeria product range, search by product name or category, and contact us for verified details, availability and current prices.">
    <ProductCatalogue />
    <div className="wellness-notice"><span>IMPORTANT INFORMATION</span><h2>Clear information. Responsible choices.</h2><p>Wealth Hub is an independent distributor. Product information is shared for general information only and is not intended to diagnose, treat, cure or prevent any disease. Speak with a qualified healthcare professional about personal health concerns.</p><a className="btn btn-gold" href="https://wa.me/message/VVH53GFF2QM2I1" target="_blank" rel="noreferrer">Ask a product question</a></div>
  </Subpage>;
}
