export interface PageSeoMetadata {
  title: string;
  description: string;
  path: string;
  robots?: string;
}

export const SITE_URL = 'https://transferblack.com.ar';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const ROUTE_SEO = {
  home: {
    title: 'Transfer Black · Remis Ejecutivo, Transfers y Logística en Córdoba',
    description:
      'Traslados ejecutivos, remis privado, transfer al Aeropuerto Taravella, cuentas corporativas para empresas, grúa 24/7, colectivos para eventos y fletes en Córdoba.',
    path: '/',
  },
  terms: {
    title: 'Términos y Condiciones — Pasajeros · Transfer Black',
    description:
      'Términos y condiciones de uso de la plataforma Transfer Black Pasajero para traslados ejecutivos, remis privado y reservas en Córdoba, Argentina.',
    path: '/terminos',
  },
  privacy: {
    title: 'Política de Privacidad — Pasajeros · Transfer Black',
    description:
      'Política de privacidad y tratamiento de datos personales de Transfer Black Pasajero conforme a la Ley 25.326 de Protección de Datos Personales en Argentina.',
    path: '/privacidad',
  },
  driverTerms: {
    title: 'Términos y Condiciones — Conductores · Transfer Black',
    description:
      'Requisitos, comisiones transparentes, liquidaciones y términos de intermediación tecnológica para conductores profesionales habilitados en Transfer Black Córdoba.',
    path: '/terminos-conductores',
  },
  driverPrivacy: {
    title: 'Política de Privacidad — Conductores · Transfer Black',
    description:
      'Política de privacidad, verificación documental y tratamiento de datos personales para conductores registrados en Transfer Black Córdoba.',
    path: '/privacidad-conductores',
  },
  download: {
    title: 'Descargar la app · Transfer Black',
    description:
      'Descargá gratis la app de pasajeros de Transfer Black para Android (Google Play) o iPhone (App Store) y pedí tu remis ejecutivo en Córdoba.',
    path: '/descargar',
  },
  deleteAccount: {
    title: 'Eliminación de Cuenta y Datos · Transfer Black',
    description:
      'Cómo solicitar la eliminación definitiva de tu cuenta y datos personales en Transfer Black Pasajero y Transfer Black Conductor.',
    path: '/eliminar-cuenta',
  },
} as const satisfies Record<string, PageSeoMetadata>;
