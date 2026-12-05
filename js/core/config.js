/**
 * ============================================================
 *  TECLEX · Configuración central
 * ============================================================
 *  Este es el ÚNICO archivo que necesitas editar para
 *  personalizar la plataforma (nombre, colegio, Firebase).
 * ============================================================
 */
export const CONFIG = {
  // ── Identidad (nombre provisional, cámbialo cuando quieras) ──
  appName: 'TECLEX',
  lema: 'Aprende a teclear jugando',
  colegio: 'Mi Colegio',
  contacto: 'soporte@tu-colegio.edu.co',

  // ── Roles y acceso ──
  // Único administrador. Debe coincidir con el correo de firestore.rules (función bootstrapAdmin).
  // Solo esta cuenta de Google (verificada) puede ser administrador.
  adminEmail: 'franksanlo@gmail.com',
  // Dominio de Google Workspace del colegio (ej. 'micolegio.edu.co').
  // Si lo llenas, Google sugerirá esa cuenta institucional. Déjalo '' si no aplica.
  dominioInstitucional: '',
  // Dominio "inventado" para las cuentas con usuario + PIN (nunca recibe correos).
  dominioPin: 'alumnos.teclex.local',

  // ── Privacidad (Ley 1581 de 2012) ──
  versionAvisoPrivacidad: '2026-01',

  // ── Firebase ──
  // Pega aquí el objeto de configuración de tu app web (Consola Firebase →
  // Configuración del proyecto → Tus apps → SDK). Estos valores NO son
  // secretos; la seguridad la dan las reglas de Firestore.
  firebase: {
    apiKey: 'AIzaSyB9gVxfOz0h75TPyEriArdBeYUn2pC9PVY',
    authDomain: 'teclex-35771.firebaseapp.com',
    projectId: 'teclex-35771',
    storageBucket: 'teclex-35771.firebasestorage.app',
    messagingSenderId: '560535901135',
    appId: '1:560535901135:web:8e7f1580b222ab271e78ba',
  },
  // App Check (recomendado): clave pública de reCAPTCHA v3 registrada en Firebase → App Check.
  // Evita que otros sitios o scripts usen tu proyecto. Déjala '' hasta registrarla (ver docs/CONFIABILIDAD.md).
  // Activa (solo envía la credencial; NO se exige en Firebase hasta que las métricas lo permitan). Para pausarla: ''.
  appCheckSiteKey: '6Lew9T8uAAAAAAXPsNraGZfi77RsW4coBe1mlgkL',
  appCheckProveedor: 'enterprise', // 'enterprise' (Fraud Defense / reCAPTCHA Enterprise) o 'v3' (clásico, obsoleto)
  firebaseSdk: '10.14.1', // versión del SDK modular cargado por CDN

  version: '0.1.0',
};

/** ¿Ya pegaste tu configuración real de Firebase? Si no, la app corre en modo demo local. */
export const firebaseConfigurado = () =>
  !String(CONFIG.firebase.apiKey).startsWith('REEMPLAZA');
