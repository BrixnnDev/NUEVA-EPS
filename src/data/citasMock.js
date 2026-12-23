// Datos de prueba para la interfaz de agendamiento.
// Cuando se conecte la API, reemplazar estos export por las consultas reales.

export const SEDES = [
  {
    id: 'bogota-centro',
    nombre: 'Centro de Atención Bogotá Centro',
    ciudad: 'Bogotá',
    direccion: 'Cra. 7 # 12-45, La Candelaria',
    horario: 'Lun a Vie · 7:30 a.m. – 5:00 p.m.',
  },
  {
    id: 'bogota-norte',
    nombre: 'Centro de Atención Bogotá Norte',
    ciudad: 'Bogotá',
    direccion: 'Calle 100 # 19-61, Chicó',
    horario: 'Lun a Vie · 7:30 a.m. – 5:00 p.m.',
  },
  {
    id: 'medellin',
    nombre: 'Centro de Atención Medellín',
    ciudad: 'Medellín',
    direccion: 'Calle 33 # 43-52, Centro',
    horario: 'Lun a Vie · 8:00 a.m. – 5:00 p.m.',
  },
  {
    id: 'cali',
    nombre: 'Centro de Atención Cali',
    ciudad: 'Cali',
    direccion: 'Av. 5 Norte # 23-45, Granada',
    horario: 'Lun a Vie · 8:00 a.m. – 5:00 p.m.',
  },
];

export const ESPECIALIDADES = [
  {
    id: 'medicina-general',
    nombre: 'Medicina General',
    descripcion: 'Consulta médica general y control de salud',
    duracion: '30 min',
  },
  {
    id: 'odontologia',
    nombre: 'Odontología',
    descripcion: 'Evaluación, limpieza y tratamientos dentales',
    duracion: '30 min',
  },
  {
    id: 'pediatria',
    nombre: 'Pediatría',
    descripcion: 'Control y atención de niños y adolescentes',
    duracion: '30 min',
  },
  {
    id: 'ginecologia',
    nombre: 'Ginecología',
    descripcion: 'Consulta ginecológica y control prenatal',
    duracion: '40 min',
  },
  {
    id: 'psicologia',
    nombre: 'Psicología',
    descripcion: 'Acompañamiento y orientación psicológica',
    duracion: '45 min',
  },
  {
    id: 'laboratorio',
    nombre: 'Toma de muestras / Laboratorio',
    descripcion: 'Exámenes de laboratorio clínico',
    duracion: '15 min',
  },
];

export const HORARIOS_BASE = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '13:30', '14:00', '14:30', '15:00',
  '15:30', '16:00',
];

export const TIPOS_DOCUMENTO = [
  { value: 'adulto-sin-documento', label: 'Adulto sin documento', requiereNumero: false },
  { value: 'carne-diploma', label: 'Carné diploma', requiereNumero: true },
  { value: 'cedula-ciudadania', label: 'Cédula de ciudadanía', requiereNumero: true },
  { value: 'cedula-extranjeria', label: 'Cédula de extranjería', requiereNumero: true },
  { value: 'menor-sin-identificacion', label: 'Menor sin identificación', requiereNumero: false },
  { value: 'numero-identificacion-personal', label: 'Número de identificación personal', requiereNumero: true },
  { value: 'numero-identificacion-tributario', label: 'Número de identificación tributario', requiereNumero: true },
  { value: 'otros', label: 'Otros', requiereNumero: true },
  { value: 'pasaporte', label: 'Pasaporte', requiereNumero: true },
  { value: 'permiso-especial', label: 'Permiso especial', requiereNumero: true },
  { value: 'permiso-temporal', label: 'Permiso temporal', requiereNumero: true },
  { value: 'registro-civil', label: 'Registro civil', requiereNumero: true },
  { value: 'tarjeta-identidad', label: 'Tarjeta de identidad', requiereNumero: true },
];

export function toISODate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getFechasDisponibles(cantidad = 6) {
  const fechas = [];
  const actual = new Date();
  actual.setHours(0, 0, 0, 0);

  while (fechas.length < cantidad) {
    if (actual.getDay() !== 0) {
      fechas.push(new Date(actual));
    }
    actual.setDate(actual.getDate() + 1);
  }
  return fechas;
}

export function getHorariosPorFecha(fechaISO, sedeId) {
  const seed = [...`${fechaISO}${sedeId}`].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return HORARIOS_BASE.map((hora, index) => ({
    hora,
    disponible: (seed + index * 7) % 5 !== 0,
  }));
}

export function formatearFecha(fechaISO) {
  if (!fechaISO) return '';
  const [year, month, day] = fechaISO.split('-').map(Number);
  const fecha = new Date(year, month - 1, day);
  return fecha.toLocaleDateString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function generarNumeroTurno() {
  const year = new Date().getFullYear();
  const consecutivo = String(Math.floor(100000 + Math.random() * 900000));
  return `NE-${year}-${consecutivo}`;
}
