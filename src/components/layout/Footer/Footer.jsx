import { FiPhone, FiMapPin, FiUser, FiMap } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__group site-footer__group--contact">
          <a className="site-footer__item" href="tel:018000954400">
            <span className="site-footer__icon-wrap" aria-hidden="true">
              <FiPhone />
            </span>
            <span className="site-footer__text">
              <span className="site-footer__label">Línea nacional</span>
              <span className="site-footer__value">01 8000 954 400</span>
            </span>
          </a>

          <span className="site-footer__item">
            <span className="site-footer__icon-wrap" aria-hidden="true">
              <FiMapPin />
            </span>
            <span className="site-footer__text">
              <span className="site-footer__label">Ubicación</span>
              <span className="site-footer__value">Bogotá, Colombia</span>
            </span>
          </span>
        </div>

        <div className="site-footer__group site-footer__group--links">
          <a className="site-footer__link" href="#oficinas">
            <FiMap className="site-footer__link-icon" aria-hidden="true" />
            <span>Puntos de atención</span>
          </a>
          <a className="site-footer__link site-footer__link--highlight" href="#login">
            <FiUser className="site-footer__link-icon" aria-hidden="true" />
            <span>Oficina Virtual</span>
          </a>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <p className="site-footer__copy">
            © {new Date().getFullYear()} NUEVA EPS S.A. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
