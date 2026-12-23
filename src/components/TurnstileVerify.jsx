import { useEffect, useRef, useState } from 'react';
import { FiCheck, FiShield } from 'react-icons/fi';
import './TurnstileVerify.css';

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';
const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

export default function TurnstileVerify({ onChange, resetKey = 0 }) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const [demoChecked, setDemoChecked] = useState(false);
  const [status, setStatus] = useState(SITE_KEY ? 'loading' : 'demo');

  useEffect(() => {
    if (!SITE_KEY) {
      onChange?.('');
      return undefined;
    }

    let cancelled = false;

    const renderWidget = () => {
      if (cancelled || !containerRef.current || !window.turnstile) return;
      if (widgetIdRef.current !== null) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: SITE_KEY,
        theme: 'light',
        size: 'normal',
        callback: (token) => onChange?.(token),
        'expired-callback': () => onChange?.(''),
        'error-callback': () => {
          setStatus('error');
          onChange?.('');
        },
      });
      setStatus('ready');
    };

    if (window.turnstile) {
      queueMicrotask(renderWidget);
    } else {
      const existing = document.querySelector(`script[src="${TURNSTILE_SCRIPT}"]`);
      if (existing) {
        existing.addEventListener('load', renderWidget);
      } else {
        const script = document.createElement('script');
        script.src = TURNSTILE_SCRIPT;
        script.async = true;
        script.defer = true;
        script.addEventListener('load', renderWidget);
        script.addEventListener('error', () => setStatus('error'));
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (widgetIdRef.current !== null && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [onChange, resetKey]);

  if (status === 'demo') {
    return (
      <div className="turnstile-box">
        <label className={`turnstile-check ${demoChecked ? 'is-checked' : ''}`}>
          <input
            type="checkbox"
            checked={demoChecked}
            onChange={(e) => {
              setDemoChecked(e.target.checked);
              onChange?.(e.target.checked ? 'demo-verificado' : '');
            }}
          />
          <span className="turnstile-check__box" aria-hidden="true">
            {demoChecked ? <FiCheck /> : <FiShield />}
          </span>
          <span className="turnstile-check__text">
            <strong>No soy un robot</strong>
            <small>Cloudflare Turnstile · modo demostración</small>
          </span>
        </label>
        <div className="turnstile-box__brand" aria-hidden="true">
          <FiShield />
          <span>Turnstile</span>
        </div>
        <p className="turnstile-box__note">
          Modo demo · configura <code>VITE_TURNSTILE_SITE_KEY</code> en <code>.env</code> para activar Turnstile.
        </p>
      </div>
    );
  }

  return (
    <div className="turnstile-box turnstile-box--real">
      {status === 'loading' && <p className="turnstile-box__loading">Cargando verificación de seguridad…</p>}
      {status === 'error' && (
        <p className="turnstile-box__error" role="alert">
          No se pudo cargar Cloudflare Turnstile. Recarga la página e inténtalo de nuevo.
        </p>
      )}
      <div ref={containerRef} />
      <div className="turnstile-box__brand" aria-hidden="true">
        <FiShield />
        <span>Protegido por Cloudflare Turnstile</span>
      </div>
    </div>
  );
}
