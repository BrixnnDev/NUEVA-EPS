import { useCallback, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiAlertCircle,
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiCheckCircle,
  FiClipboard,
  FiClock,
  FiMapPin,
  FiPrinter,
  FiRotateCcw,
} from 'react-icons/fi';
import TurnstileVerify from '../../components/TurnstileVerify';
import {
  SEDES,
  ESPECIALIDADES,
  TIPOS_DOCUMENTO,
  getFechasDisponibles,
  getHorariosPorFecha,
  formatearFecha,
  generarNumeroTurno,
  toISODate,
} from '../../data/citasMock';
import './NuevaCita.css';

const TOTAL_STEPS = 6;

const INITIAL_FORM = {
  verificado: false,
  tipoDocumento: '',
  documento: '',
  sedeId: '',
  especialidadId: '',
  fecha: '',
  hora: '',
  nombres: '',
  apellidos: '',
  fechaNacimiento: '',
  telefono: '',
  correo: '',
  motivo: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TODAY_ISO = toISODate(new Date());

function validarPaso(step, form) {
  if (step === 1) {
    if (!form.verificado) return 'Debes verificar que no eres un robot para continuar.';
    if (!form.tipoDocumento) return 'Selecciona el tipo de documento.';
    const tipo = TIPOS_DOCUMENTO.find((d) => d.value === form.tipoDocumento);
    if (tipo?.requiereNumero && form.documento.trim().length < 4) {
      return `Ingresa el número de ${tipo.label.toLowerCase()}.`;
    }
  }
  if (step === 2 && !form.sedeId) return 'Selecciona una sede para continuar.';
  if (step === 3 && !form.especialidadId) return 'Selecciona la especialidad o servicio.';
  if (step === 4 && (!form.fecha || !form.hora)) return 'Selecciona una fecha y un horario disponible.';
  if (step === 5) {
    if (!form.nombres.trim() || !form.apellidos.trim()) return 'Ingresa tus nombres y apellidos.';
    if (!form.fechaNacimiento) return 'Ingresa tu fecha de nacimiento.';
    if (form.fechaNacimiento >= TODAY_ISO) return 'La fecha de nacimiento no puede ser hoy ni futura.';
    if (!/^\d{7,10}$/.test(form.telefono.trim())) return 'Ingresa un celular válido (7 a 10 dígitos).';
    if (!EMAIL_RE.test(form.correo.trim())) return 'Ingresa un correo electrónico válido.';
  }
  return '';
}

export default function NuevaCita({ onBack }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [turno, setTurno] = useState('');
  const [resetKey, setResetKey] = useState(0);

  const handleVerify = useCallback((token) => {
    setForm((prev) => ({ ...prev, verificado: Boolean(token) }));
    setError('');
  }, []);

  const fechas = useMemo(() => getFechasDisponibles(6), []);
  const horarios = useMemo(
    () => (form.fecha ? getHorariosPorFecha(form.fecha, form.sedeId) : []),
    [form.fecha, form.sedeId],
  );

  const tipoDocumento = TIPOS_DOCUMENTO.find((d) => d.value === form.tipoDocumento);
  const sede = SEDES.find((s) => s.id === form.sedeId);
  const especialidad = ESPECIALIDADES.find((e) => e.id === form.especialidadId);

  const update = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'fecha' || field === 'sedeId') next.hora = '';
      if (field === 'tipoDocumento') next.documento = '';
      return next;
    });
    setError('');
  };

  const handleNext = () => {
    const message = validarPaso(step, form);
    if (message) {
      setError(message);
      return;
    }
    setError('');
    if (step === 5) {
      setTurno(generarNumeroTurno());
    }
    setStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  };

  const handleBack = () => {
    setError('');
    if (step === 1) {
      onBack();
      return;
    }
    if (step === 2) {
      setForm((prev) => ({ ...prev, verificado: false }));
      setResetKey((prev) => prev + 1);
    }
    setStep((prev) => prev - 1);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setTurno('');
    setError('');
    setResetKey((prev) => prev + 1);
    setStep(1);
  };

  return (
    <main className="nueva-cita">
      <div className="container nueva-cita__inner">
        <header className="nueva-cita__heading">
          <h1>Nueva cita</h1>
          {step !== 1 && (
            <p>Agenda tu turno en pocos pasos. Selecciona la sede, el servicio y el horario que mejor te convenga.</p>
          )}
        </header>

        <motion.section
          key={step}
          className="cita-step"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {step === 1 && (
            <>
              <div className="cita-step__header">
                <h2>Verificación y tipo de documento</h2>
                <p>Confirma que no eres un robot y elige con qué documento agendarás tu cita.</p>
              </div>

              <div className="verify-layout">
                <div className="verify-col">
                  <TurnstileVerify onChange={handleVerify} resetKey={resetKey} />
                </div>

                <div className="verify-doc">
                  <label className="field" htmlFor="tipo-documento">
                    <span className="field__label">Tipo de documento *</span>
                    <select
                      id="tipo-documento"
                      value={form.tipoDocumento}
                      onChange={(e) => update('tipoDocumento', e.target.value)}
                    >
                      <option value="">Selecciona un tipo de documento</option>
                      {TIPOS_DOCUMENTO.map((doc) => (
                        <option key={doc.value} value={doc.value}>{doc.label}</option>
                      ))}
                    </select>
                  </label>

                  {form.verificado && form.tipoDocumento && (
                    <motion.div
                      className="doc-number"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      <label className="field">
                        <span className="field__label">
                          Número de {tipoDocumento.label} {tipoDocumento.requiereNumero ? '*' : '(opcional)'}
                        </span>
                        <input
                          type="text"
                          placeholder="Ingresa el número de identificación"
                          value={form.documento}
                          onChange={(e) => update('documento', e.target.value)}
                        />
                      </label>
                      {!tipoDocumento.requiereNumero && (
                        <p className="field__hint">
                          Para «{tipoDocumento.label}» no es obligatorio diligenciar un número.
                        </p>
                      )}
                    </motion.div>
                  )}

                  {!form.verificado && form.tipoDocumento && (
                    <p className="schedule__hint">
                      Marca «No soy un robot» para habilitar el campo del número de documento.
                    </p>
                  )}
                  {form.verificado && !form.tipoDocumento && (
                    <p className="schedule__hint">Selecciona un tipo de documento para continuar.</p>
                  )}
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="cita-step__header">
                <h2>¿En qué sede quieres atenderte?</h2>
                <p>Elige el punto de atención más cercano para tu cita.</p>
              </div>
              <div className="selection-grid">
                {SEDES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`select-card ${form.sedeId === item.id ? 'is-selected' : ''}`}
                    onClick={() => update('sedeId', item.id)}
                    aria-pressed={form.sedeId === item.id}
                  >
                    <span className="select-card__icon" aria-hidden="true"><FiMapPin /></span>
                    <span className="select-card__body">
                      <span className="select-card__title">{item.nombre}</span>
                      <span className="select-card__meta">{item.direccion}</span>
                      <span className="select-card__meta">{item.horario}</span>
                    </span>
                    <span className="select-card__check" aria-hidden="true"><FiCheck /></span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="cita-step__header">
                <h2>¿Qué servicio necesitas?</h2>
                <p>Selecciona la especialidad o el servicio médico para tu cita.</p>
              </div>
              <div className="selection-grid selection-grid--2">
                {ESPECIALIDADES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`select-card ${form.especialidadId === item.id ? 'is-selected' : ''}`}
                    onClick={() => update('especialidadId', item.id)}
                    aria-pressed={form.especialidadId === item.id}
                  >
                    <span className="select-card__icon" aria-hidden="true"><FiClipboard /></span>
                    <span className="select-card__body">
                      <span className="select-card__title">{item.nombre}</span>
                      <span className="select-card__meta">{item.descripcion}</span>
                      <span className="select-card__duration"><FiClock aria-hidden="true" /> {item.duracion}</span>
                    </span>
                    <span className="select-card__check" aria-hidden="true"><FiCheck /></span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <div className="cita-step__header">
                <h2>Elige fecha y hora</h2>
                <p>Cupos disponibles para {sede?.nombre} · {especialidad?.nombre}.</p>
              </div>

              <div className="schedule__block">
                <p className="schedule__label">Fecha</p>
                <div className="date-list">
                  {fechas.map((date) => {
                    const iso = toISODate(date);
                    return (
                      <button
                        key={iso}
                        type="button"
                        className={`date-chip ${form.fecha === iso ? 'is-selected' : ''}`}
                        onClick={() => update('fecha', iso)}
                        aria-pressed={form.fecha === iso}
                      >
                        <span className="date-chip__weekday">
                          {date.toLocaleDateString('es-CO', { weekday: 'short' }).replace('.', '')}
                        </span>
                        <span className="date-chip__day">{date.getDate()}</span>
                        <span className="date-chip__month">
                          {date.toLocaleDateString('es-CO', { month: 'short' }).replace('.', '')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="schedule__block">
                <p className="schedule__label">Horarios disponibles</p>
                {form.fecha ? (
                  <div className="time-grid">
                    {horarios.map(({ hora, disponible }) => (
                      <button
                        key={hora}
                        type="button"
                        className={`time-chip ${form.hora === hora ? 'is-selected' : ''}`}
                        onClick={() => disponible && update('hora', hora)}
                        disabled={!disponible}
                        aria-pressed={form.hora === hora}
                      >
                        {hora}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="schedule__hint">Selecciona primero una fecha para ver los horarios.</p>
                )}
              </div>
            </>
          )}

          {step === 5 && (
            <>
              <div className="cita-step__header">
                <h2>Datos del afiliado</h2>
                <p>Verifica que la información coincida con tu documento de identidad.</p>
              </div>

              <div className="doc-verified">
                <FiCheckCircle aria-hidden="true" />
                <span>
                  <strong>{tipoDocumento?.label}</strong>
                  {form.documento ? ` · ${form.documento}` : ' · Sin número de documento'}
                </span>
              </div>

              <div className="form-grid">
                <label className="field">
                  <span className="field__label">Nombres *</span>
                  <input
                    type="text"
                    placeholder="Tus nombres"
                    value={form.nombres}
                    onChange={(e) => update('nombres', e.target.value)}
                  />
                </label>

                <label className="field">
                  <span className="field__label">Apellidos *</span>
                  <input
                    type="text"
                    placeholder="Tus apellidos"
                    value={form.apellidos}
                    onChange={(e) => update('apellidos', e.target.value)}
                  />
                </label>

                <label className="field">
                  <span className="field__label">Fecha de nacimiento *</span>
                  <input
                    type="date"
                    max={TODAY_ISO}
                    value={form.fechaNacimiento}
                    onChange={(e) => update('fechaNacimiento', e.target.value)}
                  />
                </label>

                <label className="field">
                  <span className="field__label">Celular *</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    placeholder="Ej. 3001234567"
                    value={form.telefono}
                    onChange={(e) => update('telefono', e.target.value)}
                  />
                </label>

                <label className="field field--full">
                  <span className="field__label">Correo electrónico *</span>
                  <input
                    type="email"
                    placeholder="nombre@correo.com"
                    value={form.correo}
                    onChange={(e) => update('correo', e.target.value)}
                  />
                </label>

                <label className="field field--full">
                  <span className="field__label">Motivo de consulta (opcional)</span>
                  <textarea
                    rows="3"
                    placeholder="Cuéntanos brevemente el motivo de tu cita"
                    value={form.motivo}
                    onChange={(e) => update('motivo', e.target.value)}
                  />
                </label>
              </div>
            </>
          )}

          {step === 6 && (
            <div className="confirmation">
              <div className="confirmation__hero">
                <span className="confirmation__icon" aria-hidden="true"><FiCheckCircle /></span>
                <h2>¡Tu cita ha sido agendada!</h2>
                <p>Conserva el número de turno para presentarte el día de tu atención.</p>
                <div className="confirmation__turno">
                  <span>Número de turno</span>
                  <strong>{turno}</strong>
                </div>
              </div>

              <div className="summary">
                <h3>Resumen de la cita</h3>
                <dl className="summary__list">
                  <div><dt>Sede</dt><dd>{sede?.nombre}<small>{sede?.direccion}</small></dd></div>
                  <div><dt>Servicio</dt><dd>{especialidad?.nombre}</dd></div>
                  <div><dt>Fecha</dt><dd className="capitalize">{formatearFecha(form.fecha)}</dd></div>
                  <div><dt>Hora</dt><dd>{form.hora}</dd></div>
                  <div>
                    <dt>Afiliado</dt>
                    <dd>
                      {form.nombres} {form.apellidos}
                      <small>
                        {tipoDocumento?.label}
                        {form.documento ? ` · ${form.documento}` : ''}
                      </small>
                    </dd>
                  </div>
                  <div><dt>Contacto</dt><dd>{form.telefono}<small>{form.correo}</small></dd></div>
                  {form.motivo.trim() && <div><dt>Motivo</dt><dd>{form.motivo}</dd></div>}
                </dl>
                <p className="summary__note">
                  Por favor llega 15 minutos antes de la hora agendada y lleva tu documento de identidad.
                </p>
              </div>
            </div>
          )}

          {error && (
            <p className="cita-step__error" role="alert">
              <FiAlertCircle aria-hidden="true" />
              <span>{error}</span>
            </p>
          )}

          <div className="cita-step__actions">
            <button type="button" className="btn btn--ghost" onClick={handleBack}>
              <FiArrowLeft aria-hidden="true" />
              <span>{step === 1 ? 'Volver al inicio' : 'Atrás'}</span>
            </button>

            {step < 6 ? (
              <button type="button" className="btn btn--primary" onClick={handleNext}>
                <span>{step === 5 ? 'Confirmar cita' : 'Continuar'}</span>
                <FiArrowRight aria-hidden="true" />
              </button>
            ) : (
              <div className="cita-step__final-actions">
                <button type="button" className="btn btn--ghost" onClick={handleReset}>
                  <FiRotateCcw aria-hidden="true" />
                  <span>Agendar otra cita</span>
                </button>
                <button type="button" className="btn btn--primary" onClick={() => window.print()}>
                  <FiPrinter aria-hidden="true" />
                  <span>Imprimir comprobante</span>
                </button>
                <button type="button" className="btn btn--secondary" onClick={onBack}>
                  <span>Volver al inicio</span>
                </button>
              </div>
            )}
          </div>
        </motion.section>
      </div>
    </main>
  );
}
