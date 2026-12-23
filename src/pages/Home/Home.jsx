import { motion } from 'framer-motion';
import {
  FiCalendar,
  FiClipboard,
  FiArrowRight,
  FiUsers,
  FiFileText,
  FiEdit3,
  FiSmartphone,
  FiMessageCircle,
  FiGlobe,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import fondo from '../../assets/Img/fondo-citas.svg';
import './Home.css';

const OPTIONS = [
  {
    id: 'nueva',
    title: 'Nueva cita',
    description: 'Agenda tu cita médica en pocos pasos.',
    icon: FiCalendar,
    href: '#agendar',
    variant: 'primary',
  },
  {
    id: 'gestionar',
    title: 'Gestionar cita',
    description: 'Consulta, modifica o cancela una cita.',
    icon: FiClipboard,
    href: '#gestionar',
    variant: 'secondary',
  },
];

const QUICK_LINKS = [
  {
    id: 'afiliaciones',
    title: 'Si tu cita es para trámites de Afiliaciones, ingresa',
    icon: FiUsers,
    href: '#afiliaciones',
  },
  {
    id: 'cartas',
    title: 'Consulta las cartas de derechos, deberes y desempeño',
    icon: FiFileText,
    href: '#cartas',
  },
  {
    id: 'autogestion',
    title: 'Autogestiona tus trámites de afiliaciones',
    icon: FiEdit3,
    href: '#autogestion',
  },
];

const CHANNELS = [
  { id: 'app', label: 'APP WEB', icon: FiSmartphone, href: '#app-web' },
  { id: 'eva', label: 'Chat con Eva', icon: FiMessageCircle, href: '#chat-eva' },
  { id: 'portal', label: 'Portal Transaccional', icon: FiGlobe, href: '#portal' },
  { id: 'whatsapp', label: 'WhatsApp', icon: FaWhatsapp, href: '#whatsapp' },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.2, 0.8, 0.2, 1] } },
};

export default function Home({ onNavigate }) {
  return (
    <main id="inicio" className="home">
      <section className="citas-hero" aria-labelledby="citas-title">
        <div className="citas-hero__bg" aria-hidden="true">
          <img src={fondo} alt="" className="citas-hero__bg-img" />
        </div>

        <div className="container citas-hero__inner">
          <motion.div
            className="citas-hero__split"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <div className="hero-panel hero-panel--left">
              <motion.p className="citas-hero__eyebrow" variants={item}>
                Citas Web
              </motion.p>

              <motion.h1 id="citas-title" className="citas-hero__title" variants={item}>
                Bienvenido(a)
              </motion.h1>

              <motion.p className="citas-hero__subtitle" variants={item}>
                Selecciona la opción que deseas realizar. Te acompañamos en cada
                paso para cuidar tu salud.
              </motion.p>

              <motion.div className="citas-options" variants={item}>
                {OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <a
                      key={opt.id}
                      href={opt.href}
                      className={`cita-card cita-card--${opt.variant}`}
                      onClick={opt.id === 'nueva' ? (e) => {
                        e.preventDefault();
                        onNavigate?.('nueva-cita');
                      } : undefined}
                    >
                      <div className="cita-card__icon-wrap">
                        <Icon className="cita-card__icon" aria-hidden="true" />
                      </div>
                      <div className="cita-card__body">
                        <h2 className="cita-card__title">{opt.title}</h2>
                        <p className="cita-card__desc">{opt.description}</p>
                      </div>
                      <span className="cita-card__arrow" aria-hidden="true">
                        <FiArrowRight />
                      </span>
                    </a>
                  );
                })}
              </motion.div>
            </div>

            <motion.div className="hero-panel hero-panel--right" variants={item}>
              <div className="quick-links" aria-label="Accesos rápidos">
                {QUICK_LINKS.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a key={link.id} href={link.href} className="quick-card">
                      <span className="quick-card__icon-wrap" aria-hidden="true">
                        <Icon className="quick-card__icon" />
                      </span>
                      <span className="quick-card__title">{link.title}</span>
                      <FiArrowRight className="quick-card__arrow" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>

              <span className="hero-panel__divider" aria-hidden="true" />

              <div className="channels">
                <p className="channels__title">
                  También puedes realizar y consultar trámites por nuestros canales no presenciales:
                </p>
                <div className="channels__grid">
                  {CHANNELS.map((channel) => {
                    const Icon = channel.icon;
                    return (
                      <a key={channel.id} href={channel.href} className="channel-card">
                        <span className="channel-card__icon-wrap" aria-hidden="true">
                          <Icon className="channel-card__icon" />
                        </span>
                        <span className="channel-card__label">{channel.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
