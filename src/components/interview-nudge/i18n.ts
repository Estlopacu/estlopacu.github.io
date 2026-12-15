export type Lang = 'en' | 'es';

export const LANGS: Lang[] = ['en', 'es'];

const SITE = 'https://estlopacu.github.io';

export function landingPath(lang: Lang): string {
  return lang === 'en' ? '/interview-nudge/' : `/interview-nudge/${lang}/`;
}

export function privacyPath(lang: Lang): string {
  return `${landingPath(lang)}privacy/`;
}

export function absolute(path: string): string {
  return `${SITE}${path}`;
}

export const LANG_LABELS: Record<Lang, string> = {
  en: 'English',
  es: 'Español',
};

const en = {
  title: 'Interview Nudge: interview concepts, one notification at a time',
  description:
    'Stay interview-ready: bite-size concepts delivered as notifications all day. Spaced repetition on iPhone and Android, no account required.',
  ogDescription:
    'Stay interview-ready: bite-size concepts delivered as notifications all day.',
  langSwitchLabel: 'Language',
  screenshotsLabel: 'App screenshots — tap to flip through',
  screenshots: [
    'Topics list showing System Design, Security & Auth, and other built-in decks',
    'Concept detail screen with Forgot and Knew it buttons',
    'Progress screen showing streak, review heatmap, and mastery per topic',
    'Recent nudges list showing notification history',
    'Topic settings: times per day, active hours, days, and notification sound',
    'Concept detail in dark theme',
  ],
  flipHint: 'tap to flip',
  iconAlt: 'Interview Nudge app icon',
  audience: 'For software engineers preparing for tech interviews',
  sub: 'Stop cramming the night before. Interview Nudge sends short pop-up reminders to your phone throughout the day — each one covering a concept that might come up in your interview.',
  iosStore: 'iOS · App Store',
  iosBeta: 'iOS · TestFlight beta',
  playStore: 'Google Play',
  playBeta: 'Android · Google Play beta',
  apk: 'Android · download APK',
  iosBetaNote: 'iOS: install TestFlight, then open the link on your iPhone.',
  playNote: {
    lead: 'Google Play beta: 1)',
    group: 'join the tester group',
    afterGroup: 'with the Google account on your phone, 2) open the',
    beta: 'beta link',
    rest: 'and tap "Become a tester", 3) install from Google Play. Please keep it installed for 14 days so we can launch on Play.',
  },
  apkNote:
    "APK: allow installs from your browser. It doesn't auto-update and can't be mixed with the Play version.",
  how: {
    eyebrow: 'HOW IT WORKS',
    title: 'Three steps, all day long',
    steps: [
      {
        title: 'A reminder pops up on your phone',
        body: 'A concept name and a short hint appear on your screen — like a text message alert. Try to recall the answer before you tap.',
      },
      {
        title: 'Read the full explanation',
        body: 'Tap to open the concept detail with the complete explanation.',
      },
      {
        title: 'Rate your recall',
        body: 'Tap "Knew it" or "Forgot" right from the reminder. The app uses spaced repetition — a learning technique that shows you forgotten concepts more often and gradually spaces out the ones you\'ve mastered — so you retain more with less effort.',
      },
    ],
  },
  decks: {
    eyebrow: 'CONCEPT DECKS',
    title: 'Built-in decks, ready on day one',
    intro:
      'These are the topics that come up most in software engineering interviews — from Google and Meta to startup on-sites.',
    note: null as string | null,
    addendum: 'Add your own topics and concepts',
  },
  features: {
    eyebrow: 'FEATURES',
    title: "What's under the hood",
    items: [
      {
        label: 'Spaced repetition',
        body: 'forgotten concepts come back sooner; known ones get spaced out.',
      },
      {
        label: 'Progress',
        body: 'daily streak, review heatmap, and mastery per topic.',
      },
      {
        label: 'Per-topic schedule',
        body: 'set how many times a day, active hours, which days, and alert sound for each deck.',
      },
      {
        label: 'Light and dark theme',
        body: 'follows your system preference or set it manually.',
      },
    ],
  },
  privacy: {
    eyebrow: 'PRIVATE BY DESIGN',
    title: 'No account, no ads, no tracking.',
    body: "Everything stays on your phone. The app doesn't even need an internet connection.",
    link: 'Read the full privacy policy →',
  },
  footerQuestions: 'Questions or feedback:',
};

export type LandingCopy = typeof en;

const es: LandingCopy = {
  title: 'Interview Nudge: conceptos de entrevista, una notificación a la vez',
  description:
    'Prepárate para tu entrevista con conceptos breves que llegan como notificaciones durante el día. Repetición espaciada en iPhone y Android, sin cuenta.',
  ogDescription:
    'Prepárate para tu entrevista con conceptos breves que llegan como notificaciones durante el día.',
  langSwitchLabel: 'Idioma',
  screenshotsLabel: 'Capturas de la app: toca para pasarlas',
  screenshots: [
    'Lista de temas con System Design, Security & Auth y otros temas incluidos',
    'Detalle de un concepto con los botones Olvidé y Lo sabía',
    'Pantalla de progreso con racha, mapa de repasos y dominio por tema',
    'Lista de avisos recientes con el historial de notificaciones',
    'Ajustes de un tema: veces al día, horas activas, días y sonido',
    'Detalle de un concepto en tema oscuro',
  ],
  flipHint: 'toca para pasar',
  iconAlt: 'Icono de la app Interview Nudge',
  audience: 'Para ingenieros de software que preparan entrevistas técnicas',
  sub: 'Deja de estudiar todo la noche anterior. Interview Nudge te envía avisos breves al teléfono durante el día, cada uno con un concepto que podría salir en tu entrevista.',
  iosStore: 'iOS · App Store',
  iosBeta: 'iOS · beta en TestFlight',
  playStore: 'Google Play',
  playBeta: 'Android · beta en Google Play',
  apk: 'Android · descargar APK',
  iosBetaNote: 'iOS: instala TestFlight y abre el enlace en tu iPhone.',
  playNote: {
    lead: 'Beta de Google Play: 1)',
    group: 'únete al grupo de testers',
    afterGroup: 'con la cuenta de Google de tu teléfono, 2) abre el',
    beta: 'enlace de la beta',
    rest: 'y toca "Become a tester" (o "Convertirse en tester"), 3) instala la app desde Google Play. Mantenla instalada 14 días para que podamos publicarla en Play.',
  },
  apkNote:
    'APK: permite instalar apps desde tu navegador. No se actualiza sola y no se puede combinar con la versión de Play.',
  how: {
    eyebrow: 'CÓMO FUNCIONA',
    title: 'Tres pasos, durante todo el día',
    steps: [
      {
        title: 'Te llega un aviso al teléfono',
        body: 'Aparece el nombre de un concepto y una pista breve, como una notificación de mensaje. Intenta recordar la respuesta antes de tocarlo.',
      },
      {
        title: 'Lee la explicación completa',
        body: 'Toca el aviso para abrir el concepto con la explicación completa.',
      },
      {
        title: 'Di si lo recordaste',
        body: 'Toca "Lo sabía" u "Olvidé" desde la misma notificación. La app usa repetición espaciada, una técnica de aprendizaje que te muestra más seguido los conceptos que olvidas y va espaciando los que ya dominas, para que recuerdes más con menos esfuerzo.',
      },
    ],
  },
  decks: {
    eyebrow: 'TEMAS',
    title: 'Temas incluidos, listos desde el primer día',
    intro:
      'Son los temas que más salen en entrevistas de ingeniería de software, de Google y Meta a startups.',
    note: 'La app está en español; el contenido de los conceptos, por ahora, en inglés.',
    addendum: 'Añade tus propios temas y conceptos',
  },
  features: {
    eyebrow: 'FUNCIONES',
    title: 'Qué hay por dentro',
    items: [
      {
        label: 'Repetición espaciada',
        body: 'los conceptos que olvidas vuelven antes; los que sabes se espacian.',
      },
      {
        label: 'Progreso',
        body: 'racha diaria, mapa de repasos y dominio por tema.',
      },
      {
        label: 'Horario por tema',
        body: 'elige cuántas veces al día, las horas activas, los días y el sonido de cada tema.',
      },
      {
        label: 'Tema claro y oscuro',
        body: 'sigue la preferencia del sistema o elígelo a mano.',
      },
    ],
  },
  privacy: {
    eyebrow: 'PRIVADA POR DISEÑO',
    title: 'Sin cuenta, sin anuncios, sin rastreo.',
    body: 'Todo se queda en tu teléfono. La app ni siquiera necesita conexión a internet.',
    link: 'Lee la política de privacidad completa →',
  },
  footerQuestions: 'Preguntas o comentarios:',
};

export const LANDING_COPY: Record<Lang, LandingCopy> = { en, es };
