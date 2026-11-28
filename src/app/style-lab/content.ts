/**
 * GymMoni Style Lab: single source of content for all 8 versions.
 * Extracted 1:1 from the live homepage (src/app/app.component.*).
 * Versions differ in design only. Never edit copy inside a version; change it here.
 */

export interface Link { label: string; href: string; }
export interface Offer { title: string; claim: string; body: string; cta: Link; imageNote: string; imageAlt: string; }
export interface Benefit { title: string; text: string; }
export interface Step { n: string; title: string; text: string; }
export interface Faq { q: string; a: string; }
export interface Testimonial { quote: string; author: string; }

export interface GymMoniContent {
  brand: { short: string; name: string; homeAriaLabel: string; tagline: string };
  nav: { items: Link[]; cta: Link; menuLabel: string };
  hero: {
    id: string;
    eyebrow: string;
    /** Three lines. The last one is the emphasised line ("Your way."). */
    headline: [string, string, string];
    lead: string;
    primaryCta: Link;
    secondaryCta: Link;
    note: string;
    imageAlt: string;
  };
  offers: { id: string; eyebrow: string; title: string; items: Offer[] };
  benefits: { title: string; items: Benefit[] };
  about: {
    id: string;
    eyebrow: string;
    title: string;
    intro: string;
    body: string;
    qualifications: string[];
    cta: Link;
    imageAlt: string;
  };
  steps: { eyebrow: string; title: string; items: Step[]; imageNote: string; imageAlt: string };
  /** Only real, approved testimonials. Render the section only when non-empty. */
  testimonials: { eyebrow: string; title: string; items: Testimonial[] };
  faq: { id: string; eyebrow: string; title: string; items: Faq[] };
  /** Closing CTA. The button repeats the primary CTA. */
  cta: { id: string; eyebrow: string; title: string; button: Link };
  /** Optional mobile sticky CTA from the live site. */
  stickyCta: Link;
  footer: { links: Link[] };
}

const PRIMARY_CTA: Link = { label: 'Kennenlerngespräch anfragen', href: '#kontakt' };

export const CONTENT: GymMoniContent = {
  brand: {
    short: 'GM',
    name: 'GYMMONI',
    homeAriaLabel: 'GymMoni – zur Startseite',
    tagline: 'Movement · Mindset · Music'
  },

  nav: {
    items: [
      { label: 'Über mich', href: '#ueber-mich' },
      { label: 'Personal Training', href: '#angebote' },
      { label: 'Online Coaching', href: '#angebote' },
      { label: 'Classes & Afroletics', href: '#angebote' },
      { label: 'FAQ', href: '#faq' }
    ],
    cta: { label: 'Kontakt / Buchen', href: '#kontakt' },
    menuLabel: 'Menü'
  },

  hero: {
    id: 'top',
    eyebrow: 'Movement · Mindset · Music',
    headline: ['Stronger body.', 'Stronger mind.', 'Your way.'],
    lead: 'Individuelles Personal Training und Online Coaching in Wien – für mehr Kraft, bessere Technik und nachhaltigen Fortschritt. 1% better every day.',
    primaryCta: PRIMARY_CTA,
    secondaryCta: { label: 'Angebote entdecken', href: '#angebote' },
    note: '1% better every day',
    imageAlt: 'Monika, GymMoni'
  },

  offers: {
    id: 'angebote',
    eyebrow: 'Angebote',
    title: 'Finde dein Training',
    items: [
      {
        title: 'Personal Training',
        claim: 'Dein Ziel. Dein Training. Meine volle Aufmerksamkeit.',
        body: '1:1-Einheiten mit Fokus auf Kraft, Technik, Bodyweight Skills und Körperkontrolle. Wien / Partnerstudios.',
        cta: { label: 'Mehr erfahren', href: '#kontakt' },
        imageNote: 'Foto 03 · PT in Aktion',
        imageAlt: 'Monika im Personal Training'
      },
      {
        title: 'Online Coaching',
        claim: 'Dein Coaching – egal, wo du trainierst.',
        body: 'Individueller Plan, regelmäßige Check-ins, Videoanalyse und Anpassungen.',
        cta: { label: 'Mehr erfahren', href: '#kontakt' },
        imageNote: 'Foto 04 · Trainingsplanung',
        imageAlt: 'Trainingsplanung im Online Coaching'
      },
      {
        title: 'Classes & Afroletics',
        claim: 'Move together. Grow together.',
        body: 'Gruppentraining und Afroletics – Energie, Bewegung und Community.',
        cta: { label: 'Mehr erfahren', href: '#kontakt' },
        imageNote: 'Foto 05 · Gruppentraining',
        imageAlt: 'Gruppentraining und Afroletics'
      }
    ]
  },

  benefits: {
    title: 'Dein Fortschritt beginnt mit einem Plan, der zu dir passt.',
    items: [
      { title: 'Technik statt blindem Wiederholen', text: 'Saubere Ausführung, Körpergefühl und sinnvolle Progression.' },
      { title: 'Kraft + Funktion', text: 'Freie Gewichte, Bodyweight, Calisthenics und Mobilität sinnvoll kombinieren.' },
      { title: 'Individuell statt 08/15', text: 'Training passend zu Ziel, Level und Alltag.' },
      { title: 'Movement • Mindset • Music', text: 'Leistungsfähigkeit, Selbstvertrauen und Freude an Bewegung.' }
    ]
  },

  about: {
    id: 'ueber-mich',
    eyebrow: 'Über mich',
    title: 'Hi, ich bin Monika',
    intro: 'Diplomierte Fitnesstrainerin und die Person hinter GymMoni. Meine Begeisterung für Training begann mit dem Wunsch, meinen eigenen Körper besser zu verstehen. Nach einem Unfall in meiner Kindheit und wiederkehrenden Beschwerden wurde mir klar, wie wertvoll gezielter Kraftaufbau, gute Technik und Körperkontrolle sind.',
    body: 'Heute kombiniere ich klassisches Krafttraining mit funktionellen Übungen, Calisthenics und Bewegung zur Musik. Mein Ansatz: individuell, technisch sauber und alltagstauglich. Nicht Perfektion von heute auf morgen, sondern Fortschritt, der bleibt.',
    qualifications: ['Dipl. Fitnesstrainerin', 'Afroletics Instructorin', 'Calisthenics-Master-Ausbildung'],
    cta: { label: 'Meine Story lesen', href: '#kontakt' },
    imageAlt: 'Monika beim Training'
  },

  steps: {
    eyebrow: 'So arbeiten wir zusammen',
    title: 'In vier Schritten zum Plan',
    items: [
      { n: '01', title: 'Kennenlernen', text: 'Ein unverbindliches Gespräch über dich und dein Training.' },
      { n: '02', title: 'Ziel & Ausgangslage', text: 'Wo du stehst, wo du hinwillst und was dein Alltag zulässt.' },
      { n: '03', title: 'Individueller Plan', text: 'Training passend zu Ziel, Level und Rahmenbedingungen.' },
      { n: '04', title: 'Training, Feedback & Anpassung', text: 'Technikfeedback und Progression, Woche für Woche.' }
    ],
    imageNote: 'Foto 07 · Calisthenics Skill',
    imageAlt: 'Calisthenics Skill'
  },

  testimonials: {
    eyebrow: 'Stimmen aus dem Coaching',
    title: 'Was Kund:innen sagen',
    items: []
  },

  faq: {
    id: 'faq',
    eyebrow: 'FAQ',
    title: 'Häufige Fragen',
    items: [
      { q: 'Brauche ich Trainingserfahrung?', a: 'Nein. Das Training wird an dein Level und deine Ziele angepasst.' },
      { q: 'Wo findet das Personal Training statt?', a: 'In Wien, je nach vereinbartem Standort und verfügbaren Trainingsmöglichkeiten.' },
      { q: 'Wie startet Online Coaching?', a: 'Mit einem Kennenlernen und der Abstimmung deiner Ziele und Rahmenbedingungen.' },
      { q: 'Kann ich einen Kurs als Anfänger:in besuchen?', a: 'Bei entsprechend ausgeschriebenen All-Levels-Kursen: ja.' },
      { q: 'Wie kann ich bezahlen?', a: 'Die verfügbaren Zahlungsarten werden im Buchungsprozess angezeigt.' },
      { q: 'Wie funktioniert eine Absage?', a: 'Die verbindliche Stornoregel wird bei der Buchung transparent ausgewiesen.' }
    ]
  },

  cta: {
    id: 'kontakt',
    eyebrow: 'Personal Training Wien · Online Coaching',
    title: 'Ready to get 1% better?',
    button: PRIMARY_CTA
  },

  stickyCta: { label: 'Jetzt anfragen', href: '#kontakt' },

  footer: {
    links: [
      { label: 'Instagram', href: '#top' },
      { label: 'TikTok', href: '#top' },
      { label: 'E-Mail', href: '#kontakt' },
      { label: 'Impressum', href: '#top' },
      { label: 'Datenschutz', href: '#top' },
      { label: 'Cookie-Einstellungen', href: '#top' }
    ]
  }
};
