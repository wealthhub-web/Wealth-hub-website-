import Link from 'next/link';
import { Subpage } from '../subpage';
import EnquiryForm from './EnquiryForm';

export default function ContactPage() {
  return <Subpage eyebrow="WEALTH HUB / CONTACT" title="Let's discuss" accent="what comes next." intro="Share a little about your project or question. The Wealth Hub team can follow up using the contact details you provide.">
    <div className="contact-page-grid"><div className="sub-card contact-info"><span>EMAIL</span><h2>Write to us.</h2><p><a href="mailto:wealthtech94@gmail.com">wealthtech94@gmail.com</a></p><span>WHATSAPP</span><h2>Start a conversation.</h2><p><a href="https://wa.me/message/VVH53GFF2QM2I1" target="_blank" rel="noreferrer">Chat with Wealth Hub ↗</a></p><span>DELIVERY</span><h2>Remote worldwide.</h2><p>Technology services are available remotely across locations.</p></div><EnquiryForm/></div>
  </Subpage>;
}
