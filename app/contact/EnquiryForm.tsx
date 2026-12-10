'use client';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function EnquiryForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: 'Website design', message: '' });
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const update = (key: keyof typeof form, value: string) => setForm(current => ({ ...current, [key]: value }));
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setStatus('');
    try {
      const response = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const result = await response.json(); setStatus(result.message || result.error || 'Please try again.');
      if (result.ok) setForm({ name: '', email: '', phone: '', interest: 'Website design', message: '' });
    } catch { setStatus('We could not connect. Please try again or contact us directly.'); }
    finally { setBusy(false); }
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-row"><label>Full name<input required value={form.name} onChange={e => update('name', e.target.value)} placeholder="Your name"/></label><label>Email address<input required type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com"/></label></div>
    <div className="form-row"><label>Phone / WhatsApp<input required value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="Your number"/></label><label>I'm interested in<select value={form.interest} onChange={e => update('interest', e.target.value)}><option>Website design</option><option>SEO</option><option>Google Business Profile</option><option>Branding & graphic design</option><option>Social media management</option><option>Wellness products</option><option>Other enquiry</option></select></label></div>
    <label>Tell us about your enquiry<textarea required rows={5} value={form.message} onChange={e => update('message', e.target.value)} placeholder="A few details about what you need..."/></label>
    <button className="btn btn-gold form-submit" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'} <ArrowUpRight size={16}/></button>
    {status && <p className="form-note" role="status">{status}</p>}
    <small>By submitting, you agree that Wealth Hub may contact you about this enquiry. Your details will only be used to respond to your request.</small>
  </form>;
}
