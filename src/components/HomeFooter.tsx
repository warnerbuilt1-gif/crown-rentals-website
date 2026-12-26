import { PhoneNumber } from './PhoneLink'
import { SITE_ADDRESS, SITE_EMAIL, SITE_GOOGLE_URL, SITE_HOURS, SITE_NAME } from '../config/site'

export default function HomeFooter() {
  return (
    <footer className="site-footer home-footer">
      <div className="home-footer-inner">
        <p className="footer-brand-name">{SITE_NAME}</p>
        <p>{SITE_ADDRESS}</p>
        <p>{SITE_HOURS}</p>
        <p>
          <PhoneNumber className="footer-link" />
        </p>
        <p>
          <a href={`mailto:${SITE_EMAIL}`} className="footer-link">{SITE_EMAIL}</a>
        </p>
        <p>
          <a href={SITE_GOOGLE_URL} className="footer-link" target="_blank" rel="noreferrer">
            Find us on Google
          </a>
        </p>
      </div>
    </footer>
  )
}
