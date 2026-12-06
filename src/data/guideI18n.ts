// Translated calendar guides. English lives in calendarGuides.ts; this file
// holds the page text for each language and the translated guides. Strings
// marked "html" may contain links or <code>.

import { calendarGuides, type CalendarGuide } from './calendarGuides';

export type GuideLang = 'en' | 'es' | 'hi';

export interface GuideUi {
  eyebrowSchool: string;
  eyebrowCalendar: string;
  onThisPage: string;
  tocLink: (name: string) => string;
  tocSchedule: string;
  tocAndroid: string;
  tocIphone: string;
  tocPrivate: string;
  linkHeading: (name: string) => string;
  /** html */
  anyIcs: string;
  scheduleHeading: string;
  scheduleIntro: string;
  /** html */
  scheduleSteps: string[];
  ctaPlay: string;
  ctaWeb: string;
  webNote: string;
  androidHeading: string;
  androidIntro: string;
  /** html */
  androidSteps: string[];
  androidNote: string;
  iphoneHeading: string;
  iphoneSteps: string[];
  /** html */
  iphoneWeb: string;
  privateHeading: string;
  privateBody: string;
  moreHeading: string;
  /** html; shown on translated pages, pointing to the English guides. */
  moreInEnglish?: string;
  schemaLastStepName: string;
  schemaLastStepText: string;
  stepName: (n: number) => string;
  breadcrumbHome: string;
  breadcrumbGuides: string;
}

export const guideUi: Record<GuideLang, GuideUi> = {
  en: {
    eyebrowSchool: 'School calendar guide',
    eyebrowCalendar: 'Calendar guide',
    onThisPage: 'On this page',
    tocLink: (n) => `1. Copy your ${n} link`,
    tocSchedule: '2. Into ROCIs Schedule',
    tocAndroid: '3. Into Google Calendar (Android)',
    tocIphone: '4. Into the iPhone Calendar',
    tocPrivate: '5. Keep it private',
    linkHeading: (n) => `Copy your ${n} calendar link`,
    anyIcs: 'Any link that ends in <code>.ics</code> or starts with <code>webcal://</code> works in the steps below.',
    scheduleHeading: 'Add it to ROCIs Schedule',
    scheduleIntro: 'ROCIs Schedule turns the link into a weekly timetable, keeps it up to date when your school changes a class, and reminds you about assignments before they are due.',
    scheduleSteps: [
      'Install ROCIs Schedule. It is free and in open beta on Google Play.',
      'On first launch, paste the link on the "Bring in your school calendar" screen. Already set up? Open Settings, then Calendar sync, and paste it there.',
      "Match any calendar course to one of yours, or let the app create it. That's it: classes refresh on their own in the background.",
    ],
    ctaPlay: 'Get ROCIs Schedule on Google Play',
    ctaWeb: 'Open the web app',
    webNote: 'On the web app, download the calendar as an .ics file and import it from Calendar sync.',
    androidHeading: 'Add it to Google Calendar (Android)',
    androidIntro: "Google Calendar on Android can't subscribe to a link by itself, so add it once from a computer:",
    androidSteps: [
      'Open <a href="https://calendar.google.com" target="_blank" rel="noopener noreferrer">calendar.google.com</a> on a computer.',
      'Next to Other calendars, select the plus button, then From URL.',
      'Paste the link (change <code>webcal://</code> to <code>https://</code> if Google refuses it) and select Add calendar.',
      'On your phone, open Google Calendar, Settings, and make sure the new calendar is turned on and synced.',
    ],
    androidNote: 'Google refreshes subscribed calendars on its own schedule, so a change at school can take several hours to show.',
    iphoneHeading: 'Add it to the iPhone Calendar',
    iphoneSteps: [
      'Open Settings, then Apps, then Calendar (on iOS 17 and earlier, Settings, then Calendar).',
      'Select Calendar Accounts, Add Account, Other, then Add Subscribed Calendar.',
      'Paste the link, select Next, then Save.',
    ],
    iphoneWeb: 'ROCIs Schedule\'s web app also runs on iPhone: see <a href="/install-on-iphone.html">how to install it on your home screen</a>.',
    privateHeading: 'Keep the link private',
    privateBody: "Anyone with the link can see the calendar. Don't post it, and if it leaks, most systems let you reset it from the same page you copied it from.",
    moreHeading: 'Other guides',
    schemaLastStepName: 'Add the link to your phone',
    schemaLastStepText: 'Paste the link into ROCIs Schedule, or subscribe to it from Google Calendar or the iPhone Calendar.',
    stepName: (n) => `Step ${n}`,
    breadcrumbHome: 'Home',
    breadcrumbGuides: 'Calendar guides',
  },
  es: {
    eyebrowSchool: 'Guía de calendario escolar',
    eyebrowCalendar: 'Guía de calendario',
    onThisPage: 'En esta página',
    tocLink: (n) => `1. Copia tu enlace de ${n}`,
    tocSchedule: '2. En ROCIs Schedule',
    tocAndroid: '3. En Google Calendar (Android)',
    tocIphone: '4. En el Calendario del iPhone',
    tocPrivate: '5. Mantenlo privado',
    linkHeading: (n) => `Copia el enlace de tu calendario de ${n}`,
    anyIcs: 'Cualquier enlace que termine en <code>.ics</code> o empiece por <code>webcal://</code> sirve para los pasos siguientes.',
    scheduleHeading: 'Añádelo a ROCIs Schedule',
    scheduleIntro: 'ROCIs Schedule convierte el enlace en un horario semanal, lo mantiene al día cuando tu centro cambia una clase y te recuerda las tareas antes de la fecha de entrega.',
    scheduleSteps: [
      'Instala ROCIs Schedule. Es gratis y está en beta abierta en Google Play.',
      'Al abrirla por primera vez, pega el enlace en la pantalla "Trae el calendario de tu escuela". ¿Ya la usas? Abre Ajustes, luego Sincronizar calendario, y pégalo ahí.',
      'Empareja cada curso del calendario con uno tuyo, o deja que la app lo cree. Listo: las clases se actualizan solas en segundo plano.',
    ],
    ctaPlay: 'Consigue ROCIs Schedule en Google Play',
    ctaWeb: 'Abrir la app web',
    webNote: 'En la app web, descarga el calendario como archivo .ics e impórtalo desde Sincronizar calendario.',
    androidHeading: 'Añádelo a Google Calendar (Android)',
    androidIntro: 'Google Calendar para Android no puede suscribirse a un enlace por sí solo, así que añádelo una vez desde un ordenador:',
    androidSteps: [
      'Abre <a href="https://calendar.google.com" target="_blank" rel="noopener noreferrer">calendar.google.com</a> en un ordenador.',
      'Junto a Otros calendarios, pulsa el botón más y luego Desde URL.',
      'Pega el enlace (cambia <code>webcal://</code> por <code>https://</code> si Google lo rechaza) y pulsa Añadir calendario.',
      'En el móvil, abre Google Calendar, Ajustes, y comprueba que el calendario nuevo está activado y sincronizado.',
    ],
    androidNote: 'Google actualiza los calendarios suscritos a su propio ritmo, así que un cambio en tu centro puede tardar varias horas en aparecer.',
    iphoneHeading: 'Añádelo al Calendario del iPhone',
    iphoneSteps: [
      'Abre Ajustes, luego Apps y luego Calendario (en iOS 17 y anteriores, Ajustes y luego Calendario).',
      'Pulsa Cuentas de calendario, Añadir cuenta, Otra y luego Añadir calendario suscrito.',
      'Pega el enlace, pulsa Siguiente y luego Guardar.',
    ],
    iphoneWeb: 'La app web de ROCIs Schedule también funciona en iPhone: mira <a href="/install-on-iphone.html">cómo instalarla en la pantalla de inicio</a> (en inglés).',
    privateHeading: 'Mantén el enlace en privado',
    privateBody: 'Cualquiera que tenga el enlace puede ver el calendario. No lo publiques y, si se filtra, la mayoría de los sistemas permiten restablecerlo desde la misma página donde lo copiaste.',
    moreHeading: 'Otras guías',
    moreInEnglish: 'Guías para Blackboard, Brightspace, Outlook, iCloud y Google Calendar, en inglés: <a href="/calendar-guides.html">todas las guías</a>.',
    schemaLastStepName: 'Añade el enlace a tu móvil',
    schemaLastStepText: 'Pega el enlace en ROCIs Schedule o suscríbete a él desde Google Calendar o el Calendario del iPhone.',
    stepName: (n) => `Paso ${n}`,
    breadcrumbHome: 'Inicio',
    breadcrumbGuides: 'Guías de calendario',
  },
  hi: {
    eyebrowSchool: 'स्कूल कैलेंडर गाइड',
    eyebrowCalendar: 'कैलेंडर गाइड',
    onThisPage: 'इस पेज पर',
    tocLink: (n) => `1. अपना ${n} लिंक कॉपी करें`,
    tocSchedule: '2. ROCIs Schedule में',
    tocAndroid: '3. Google Calendar (Android) में',
    tocIphone: '4. iPhone कैलेंडर में',
    tocPrivate: '5. लिंक को निजी रखें',
    linkHeading: (n) => `अपने ${n} कैलेंडर का लिंक कॉपी करें`,
    anyIcs: '<code>.ics</code> पर ख़त्म होने वाला या <code>webcal://</code> से शुरू होने वाला कोई भी लिंक नीचे दिए गए चरणों में काम करता है।',
    scheduleHeading: 'इसे ROCIs Schedule में जोड़ें',
    scheduleIntro: 'ROCIs Schedule इस लिंक से आपकी साप्ताहिक समय-सारिणी बना देता है, जब आपका संस्थान कोई क्लास बदलता है तो उसे अपडेट रखता है, और असाइनमेंट की डेडलाइन से पहले याद दिलाता है।',
    scheduleSteps: [
      'ROCIs Schedule इंस्टॉल करें। यह मुफ़्त है और Google Play पर ओपन बीटा में है।',
      'पहली बार खोलने पर "अपने स्कूल का कैलेंडर लाएँ" स्क्रीन पर लिंक पेस्ट करें। पहले से इस्तेमाल कर रहे हैं? सेटिंग्स, फिर कैलेंडर सिंक खोलें और वहाँ पेस्ट करें।',
      'कैलेंडर के हर कोर्स को अपने किसी कोर्स से मिलाएँ, या ऐप को नया बनाने दें। बस इतना ही: क्लासें बैकग्राउंड में अपने आप अपडेट होती रहती हैं।',
    ],
    ctaPlay: 'Google Play पर ROCIs Schedule पाएँ',
    ctaWeb: 'वेब ऐप खोलें',
    webNote: 'वेब ऐप पर, कैलेंडर को .ics फ़ाइल के रूप में डाउनलोड करें और कैलेंडर सिंक से इम्पोर्ट करें।',
    androidHeading: 'इसे Google Calendar (Android) में जोड़ें',
    androidIntro: 'Android पर Google Calendar अपने आप किसी लिंक को सब्सक्राइब नहीं कर सकता, इसलिए इसे एक बार कंप्यूटर से जोड़ें:',
    androidSteps: [
      'कंप्यूटर पर <a href="https://calendar.google.com" target="_blank" rel="noopener noreferrer">calendar.google.com</a> खोलें।',
      'Other calendars के पास प्लस बटन चुनें, फिर From URL।',
      'लिंक पेस्ट करें (अगर Google उसे न ले तो <code>webcal://</code> को <code>https://</code> से बदलें) और Add calendar चुनें।',
      'फ़ोन पर Google Calendar की Settings खोलें और देखें कि नया कैलेंडर चालू और सिंक है।',
    ],
    androidNote: 'Google सब्सक्राइब किए गए कैलेंडर अपने समय पर रिफ़्रेश करता है, इसलिए संस्थान में हुआ बदलाव दिखने में कई घंटे लग सकते हैं।',
    iphoneHeading: 'इसे iPhone कैलेंडर में जोड़ें',
    iphoneSteps: [
      'Settings, फिर Apps, फिर Calendar खोलें (iOS 17 और उससे पहले: Settings, फिर Calendar)।',
      'Calendar Accounts, Add Account, Other, फिर Add Subscribed Calendar चुनें।',
      'लिंक पेस्ट करें, Next चुनें, फिर Save।',
    ],
    iphoneWeb: 'ROCIs Schedule का वेब ऐप iPhone पर भी चलता है: <a href="/install-on-iphone.html">होम स्क्रीन पर इंस्टॉल करने का तरीका</a> देखें (अंग्रेज़ी में)।',
    privateHeading: 'लिंक को निजी रखें',
    privateBody: 'जिसके पास भी लिंक है वह कैलेंडर देख सकता है। इसे कहीं पोस्ट न करें, और अगर यह लीक हो जाए तो ज़्यादातर सिस्टम उसी पेज से इसे रीसेट करने देते हैं जहाँ से आपने इसे कॉपी किया था।',
    moreHeading: 'अन्य गाइड',
    moreInEnglish: 'Blackboard, Brightspace, Outlook, iCloud और Google Calendar की गाइड अंग्रेज़ी में: <a href="/calendar-guides.html">सभी गाइड</a>।',
    schemaLastStepName: 'लिंक को अपने फ़ोन में जोड़ें',
    schemaLastStepText: 'लिंक को ROCIs Schedule में पेस्ट करें, या Google Calendar या iPhone कैलेंडर से उसे सब्सक्राइब करें।',
    stepName: (n) => `चरण ${n}`,
    breadcrumbHome: 'होम',
    breadcrumbGuides: 'कैलेंडर गाइड',
  },
};

/** Translated guides; a slug missing here has no page in that language. */
const translated: Record<Exclude<GuideLang, 'en'>, Record<string, Omit<CalendarGuide, 'slug' | 'name' | 'kind'>>> = {
  es: {
    'add-canvas-calendar-to-phone': {
      title: 'Añade tu calendario de Canvas al móvil',
      description: 'Copia el enlace de Calendar Feed de Canvas y ten tus clases, tareas y fechas de entrega en el móvil: en ROCIs Schedule, Google Calendar o el Calendario del iPhone.',
      steps: [
        'Abre Calendario en Canvas.',
        'Al final de la barra lateral, selecciona Calendar Feed (puede aparecer traducido).',
        'Copia el enlace.',
      ],
      notes: ['El feed incluye los cursos en los que estás inscrito y las fechas de entrega de sus tareas.'],
    },
    'add-moodle-calendar-to-phone': {
      title: 'Añade tu calendario de Moodle al móvil',
      description: 'Exporta tu calendario de Moodle como enlace y ten los eventos de tus cursos y las fechas de entrega en el móvil, siempre al día.',
      steps: [
        'Abre Calendario y luego Importar o exportar calendarios.',
        'Elige Exportar calendario, luego Todos los eventos y un periodo.',
        'Selecciona Obtener URL del calendario y cópiala.',
      ],
      notes: [
        'Los nombres de los botones pueden variar según la versión de Moodle de tu centro.',
        'Elige el periodo más largo que ofrezca tu centro para ver más del semestre.',
        'ROCIs Schedule también puede importar las tareas de Moodle directamente desde el calendario de Moodle.',
      ],
    },
    'add-google-classroom-calendar-to-phone': {
      title: 'Añade tu calendario de Google Classroom al móvil',
      description: 'Google Classroom guarda cada clase en Google Calendar. Copia su dirección secreta en formato iCal y ten las fechas de entrega en cualquier móvil.',
      steps: [
        'Classroom guarda cada clase en Google Calendar: abre Google Calendar en un ordenador y luego Configuración.',
        'Elige el calendario de la clase a la izquierda.',
        'En Integrar el calendario, copia la Dirección secreta en formato iCal.',
      ],
      notes: ['Si la cuenta de tu centro bloquea la dirección secreta, pregunta al administrador o añade el calendario de la clase a Google Calendar en el móvil.'],
    },
  },
  hi: {
    'add-canvas-calendar-to-phone': {
      title: 'अपना Canvas कैलेंडर फ़ोन में जोड़ें',
      description: 'Canvas का Calendar Feed लिंक कॉपी करें और अपनी क्लासें, असाइनमेंट और डेडलाइन फ़ोन पर पाएँ: ROCIs Schedule, Google Calendar या iPhone कैलेंडर में।',
      steps: [
        'Canvas में Calendar खोलें।',
        'साइडबार में नीचे Calendar Feed चुनें।',
        'लिंक कॉपी करें।',
      ],
      notes: ['इस फ़ीड में आपके नामांकित कोर्स और उनके असाइनमेंट की डेडलाइन शामिल होती हैं।'],
    },
    'add-moodle-calendar-to-phone': {
      title: 'अपना Moodle कैलेंडर फ़ोन में जोड़ें',
      description: 'अपने Moodle कैलेंडर को लिंक के रूप में एक्सपोर्ट करें और कोर्स के इवेंट और असाइनमेंट की डेडलाइन फ़ोन पर पाएँ, हमेशा अपडेट।',
      steps: [
        'Calendar खोलें, फिर Import or export calendars।',
        'Export calendar चुनें, फिर All events और एक समय-सीमा।',
        'Get calendar URL चुनें और उसे कॉपी करें।',
      ],
      notes: [
        'बटनों के नाम आपके संस्थान के Moodle संस्करण के हिसाब से अलग हो सकते हैं।',
        'सेमेस्टर का ज़्यादा हिस्सा देखने के लिए आपके संस्थान में उपलब्ध सबसे लंबी समय-सीमा चुनें।',
        'ROCIs Schedule सीधे Moodle कैलेंडर से Moodle असाइनमेंट भी इम्पोर्ट कर सकता है।',
      ],
    },
    'add-google-classroom-calendar-to-phone': {
      title: 'अपना Google Classroom कैलेंडर फ़ोन में जोड़ें',
      description: 'Google Classroom हर क्लास को Google Calendar में रखता है। उसका secret iCal पता कॉपी करें और क्लास की डेडलाइन किसी भी फ़ोन पर पाएँ।',
      steps: [
        'Classroom हर क्लास को Google Calendar में रखता है: कंप्यूटर पर Google Calendar खोलें, फिर Settings।',
        'बाईं ओर क्लास का कैलेंडर चुनें।',
        'Integrate calendar में, Secret address in iCal format कॉपी करें।',
      ],
      notes: ['अगर आपके संस्थान का अकाउंट secret पता ब्लॉक करता है, तो संस्थान के एडमिन से पूछें, या क्लास का कैलेंडर फ़ोन के Google Calendar में जोड़ लें।'],
    },
  },
};

export function guidesFor(lang: GuideLang): CalendarGuide[] {
  if (lang === 'en') return calendarGuides;
  const t = translated[lang];
  return calendarGuides.filter((g) => t[g.slug]).map((g) => ({ ...g, ...t[g.slug] }));
}

export function guideUrl(lang: GuideLang, slug: string): string {
  return `https://rocisapps.com${lang === 'en' ? '' : `/${lang}`}/guides/${slug}.html`;
}

/** Every language a guide exists in, for hreflang links. */
export function guideAlternates(slug: string): { lang: GuideLang; href: string }[] {
  return (['en', 'es', 'hi'] as GuideLang[])
    .filter((l) => guidesFor(l).some((g) => g.slug === slug))
    .map((l) => ({ lang: l, href: guideUrl(l, slug) }));
}
