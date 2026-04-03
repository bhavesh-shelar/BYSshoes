function SocialIcon({ label, href, children }) {
  return (
    <a
      aria-label={label}
      className="footer__social"
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__layout">
        <div className="footer__intro">
          <a className="footer__logo" href="#home">
            <span className="footer__logo-mark" aria-hidden="true">
              △
            </span>
            <span>BYS Shoes</span>
          </a>

          <p>
            Premium performance footwear, bold storefront storytelling, and a smooth shopping
            experience built for every step.
          </p>

          <div className="footer__socials">
            <SocialIcon href="https://www.instagram.com/" label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
              </svg>
            </SocialIcon>

            <SocialIcon href="https://www.facebook.com/" label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v4h4v-4h3.2l.8-4H13V9c0-.7.3-1 1-1z" />
              </svg>
            </SocialIcon>

            <SocialIcon href="https://www.youtube.com/" label="YouTube">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 8.5a2.5 2.5 0 0 0-1.8-1.8C17.6 6.2 12 6.2 12 6.2s-5.6 0-7.2.5A2.5 2.5 0 0 0 3 8.5 26 26 0 0 0 2.5 12c0 1.2.1 2.4.5 3.5a2.5 2.5 0 0 0 1.8 1.8c1.6.5 7.2.5 7.2.5s5.6 0 7.2-.5a2.5 2.5 0 0 0 1.8-1.8c.4-1.1.5-2.3.5-3.5s-.1-2.4-.5-3.5z" />
                <path d="M10 15.5v-7l6 3.5-6 3.5z" fill="currentColor" stroke="none" />
              </svg>
            </SocialIcon>
          </div>

          <a className="footer__back" href="#home">
            ↑ Back to top
          </a>
        </div>

        <div className="footer__columns">
          <div className="footer__group">
            <span>Site Map</span>
            <a href="#home">Homepage</a>
            <a href="#featured">New & Featured</a>
            <a href="#performance">Technology</a>
            <a href="#campaigns">Resources & News</a>
            <a href="#checkout">Contact Us</a>
            <a href="#stories">Portal</a>
          </div>

          <div className="footer__group">
            <span>Legal</span>
            <a href="#home">Privacy Policy</a>
            <a href="#home">Terms of Services</a>
            <a href="#home">Lawyer's Corners</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
