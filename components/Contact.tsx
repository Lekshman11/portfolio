
import { contact } from '../data/contact';

const links = [
  { label: 'Email', href: 'mailto:' + contact.email, external: false },
  { label: 'LinkedIn', href: contact.linkedin, external: true },
  { label: 'GitHub', href: contact.github, external: true },
];

export default function Contact(){
  return <footer id="contact" tabIndex={-1} className="contact-footer" aria-label="Contact Lekshman">
    <div className="contact-landscape">
      <img className="contact-image" src="/assets/contact/trichy.webp" alt="" loading="lazy" decoding="async"/>
      <div className="contact-shade"/>
      <div className="contact-content">
        <div className="contact-signature">
          <h2 className="sr-only">Get in touch with Lekshman</h2>
          <img src="/assets/contact/lekshman-wordmark.webp" alt="" width="1400" height="467" loading="lazy" decoding="async"/>
          <p>Lekshman S. <span aria-hidden="true">/</span> Trichy, India</p>
        </div>
        <nav className="contact-links" aria-label="Contact links">
          {links.map(link=><a className="contact-link" key={link.label} href={link.href} {...(link.external?{target:'_blank',rel:'noopener noreferrer'}:{})}><span>{link.label}</span><span className="contact-arrow" aria-hidden="true">↗</span></a>)}
        </nav>
      </div>
      <span className="contact-caption">Trichy-inspired illustration</span>
    </div>
    <div className="contact-bottom">
      <span>© 2026 Lekshman S.</span>
      <a href={contact.resume} download="Lekshman_S_Resume.pdf">Download résumé</a>
      <a href="#home">Back to top <span aria-hidden="true">↑</span></a>
    </div>
  </footer>;
}
