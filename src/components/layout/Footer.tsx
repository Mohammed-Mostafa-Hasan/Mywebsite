import { siteConfig } from '@/config/site';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <p className="footer__mission">
          {siteConfig.missionLines[0]}
          <br />
          {siteConfig.missionLines[1]}
        </p>
        <ul className="footer__social">
          {siteConfig.socials.map((social) => (
            <li key={social.label}>
              <a href={social.href} aria-label={social.label} target="_blank" rel="noopener noreferrer">
                {social.short}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="footer__slogan">{siteConfig.slogan}</p>
      <div className="footer__contact">
        <p className="footer__label">Call us</p>
        {siteConfig.phones.map((phone) => (
          <a key={phone} href={`tel:${phone}`}>
            {phone}
          </a>
        ))}
      </div>
      <p className="footer__note">{siteConfig.footnote}</p>
    </footer>
  );
}
