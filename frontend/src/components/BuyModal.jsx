import { useEffect, useState } from 'react';
import { FiX, FiUser, FiMail, FiPhone, FiCheck, FiArrowRight } from 'react-icons/fi';
import './BuyModal.css';

const FIELDS = [
  { name: 'name', label: 'Full name', icon: FiUser, type: 'text', auto: 'name', hint: 'Your name', wide: true },
  { name: 'email', label: 'Email', icon: FiMail, type: 'email', auto: 'email', hint: 'you@example.com' },
  { name: 'phone', label: 'Phone / WhatsApp', icon: FiPhone, type: 'tel', auto: 'tel', hint: '98765 43210' },
];

export default function BuyModal({ api, project, price, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | busy | sent | error
  const amount = `₹${price.toLocaleString('en-IN')}`;
  const set = key => e => setForm(v => ({ ...v, [key]: e.target.value }));

  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose();
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = old; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  const submit = async e => {
    e.preventDefault();
    setStatus('busy');
    try {
      const res = await fetch(`${api}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: form.name.trim(),
          clientEmail: form.email.trim(),
          clientPhone: form.phone.trim(),
          projectType: project.category || 'Project purchase',
          projectTitle: `[BUY] ${project.title}`,
          description: `Buy request for "${project.title}" (Rs.${price}). Message: ${form.message}`,
          budget: `Rs.${price}`,
        }),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const whatsapp = `https://wa.me/917410721438?text=${encodeURIComponent(`Hi, I want to buy "${project.title}" (${amount}).`)}`;

  return (
    <div className="bm-back" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <div className="bm" role="dialog" aria-modal="true" aria-labelledby="bm-title">
        <button type="button" className="bm-close" onClick={onClose} aria-label="Close"><FiX /></button>

        {status === 'sent' ? (
          <div className="bm-done">
            <span><FiCheck /></span>
            <h3 id="bm-title">Request received</h3>
            <p>Thank you, {form.name.trim()}. Our team will contact you with payment and delivery details.</p>
            <button type="button" className="bm-submit" onClick={onClose}>Done</button>
          </div>
        ) : (
          <>
            <small>Purchase request</small>
            <h3 id="bm-title">{project.title}</h3>
            <div className="bm-price"><span>Project price</span><b>{amount}</b></div>

            <form onSubmit={submit}>
              {FIELDS.map(({ name, label, icon: Icon, type, auto, hint, wide }) => (
                <label key={name} className={wide ? 'wide' : undefined}>
                  <span>{label} *</span>
                  <div>
                    <Icon />
                    <input
                      type={type} autoComplete={auto} placeholder={hint} value={form[name]} onChange={set(name)} required
                      autoFocus={name === 'name'}
                      {...(name === 'phone' ? { pattern: '[0-9+() \\-]{10,17}', title: 'Enter a valid phone number' } : {})}
                    />
                  </div>
                </label>
              ))}
              <label className="wide">
                <span>Message (optional)</span>
                <textarea rows="3" placeholder="Any customisation you need?" value={form.message} onChange={set('message')} />
              </label>

              {status === 'error' && (
                <p className="bm-error wide" role="alert">
                  Your request could not be sent. Please try again or <a href={whatsapp} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
                </p>
              )}
              <button type="submit" className="bm-submit wide" disabled={status === 'busy'}>
                {status === 'busy' ? 'Sending…' : <>Send purchase request <FiArrowRight /></>}
              </button>
              <p className="bm-note wide">No payment is taken now. We confirm the details with you first.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
