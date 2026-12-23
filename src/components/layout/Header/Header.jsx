import { useState, useEffect } from 'react';
import logo from '../../../assets/Img/logo-nueva-eps.svg';
import './Header.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="mainbar">
        <div className="mainbar__inner">
          <a className="brand" href="#inicio" aria-label="NUEVA EPS - Inicio">
            <img src={logo} alt="NUEVA EPS" className="brand__logo" />
          </a>

          <div className="mainbar__heading">
            <p className="mainbar__title">Agendamiento de turno para oficina de atención</p>
          </div>

          <div className="mainbar__spacer" aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}
