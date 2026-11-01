import { Component, HostListener } from '@angular/core';

interface Offer { title: string; claim: string; body: string; photo: string; tint: string; }
interface Benefit { icon: 'target' | 'activity' | 'user' | 'music'; title: string; text: string; }
interface Step { n: string; title: string; text: string; }
interface Faq { q: string; a: string; }
interface Testimonial { quote: string; author: string; }

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'gym-moni-web';

  menuOpen = false;
  openFaq = 0;

  nav = [
    { label: 'Über mich', href: '#ueber-mich' },
    { label: 'Personal Training', href: '#angebote' },
    { label: 'Online Coaching', href: '#angebote' },
    { label: 'Classes & Afroletics', href: '#angebote' },
    { label: 'FAQ', href: '#faq' }
  ];

  offers: Offer[] = [
    { title: 'Personal Training', claim: 'Dein Ziel. Dein Training. Meine volle Aufmerksamkeit.', body: '1:1-Einheiten mit Fokus auf Kraft, Technik, Bodyweight Skills und Körperkontrolle. Wien / Partnerstudios.', photo: 'Foto 03 · PT in Aktion', tint: 'sand' },
    { title: 'Online Coaching', claim: 'Dein Coaching – egal, wo du trainierst.', body: 'Individueller Plan, regelmäßige Check-ins, Videoanalyse und Anpassungen.', photo: 'Foto 04 · Trainingsplanung', tint: 'sand-light' },
    { title: 'Classes & Afroletics', claim: 'Move together. Grow together.', body: 'Gruppentraining und Afroletics – Energie, Bewegung und Community.', photo: 'Foto 05 · Gruppentraining', tint: 'sand' }
  ];

  benefits: Benefit[] = [
    { icon: 'target', title: 'Technik statt blindem Wiederholen', text: 'Saubere Ausführung, Körpergefühl und sinnvolle Progression.' },
    { icon: 'activity', title: 'Kraft + Funktion', text: 'Freie Gewichte, Bodyweight, Calisthenics und Mobilität sinnvoll kombinieren.' },
    { icon: 'user', title: 'Individuell statt 08/15', text: 'Training passend zu Ziel, Level und Alltag.' },
    { icon: 'music', title: 'Movement • Mindset • Music', text: 'Leistungsfähigkeit, Selbstvertrauen und Freude an Bewegung.' }
  ];

  qualifications = ['Dipl. Fitnesstrainerin', 'Afroletics Instructorin', 'Calisthenics-Master-Ausbildung'];

  steps: Step[] = [
    { n: '01', title: 'Kennenlernen', text: 'Ein unverbindliches Gespräch über dich und dein Training.' },
    { n: '02', title: 'Ziel & Ausgangslage', text: 'Wo du stehst, wo du hinwillst und was dein Alltag zulässt.' },
    { n: '03', title: 'Individueller Plan', text: 'Training passend zu Ziel, Level und Rahmenbedingungen.' },
    { n: '04', title: 'Training, Feedback & Anpassung', text: 'Technikfeedback und Progression, Woche für Woche.' }
  ];

  // Only real, approved testimonials. The section stays hidden while this is empty.
  testimonials: Testimonial[] = [];

  faqs: Faq[] = [
    { q: 'Brauche ich Trainingserfahrung?', a: 'Nein. Das Training wird an dein Level und deine Ziele angepasst.' },
    { q: 'Wo findet das Personal Training statt?', a: 'In Wien, je nach vereinbartem Standort und verfügbaren Trainingsmöglichkeiten.' },
    { q: 'Wie startet Online Coaching?', a: 'Mit einem Kennenlernen und der Abstimmung deiner Ziele und Rahmenbedingungen.' },
    { q: 'Kann ich einen Kurs als Anfänger:in besuchen?', a: 'Bei entsprechend ausgeschriebenen All-Levels-Kursen: ja.' },
    { q: 'Wie kann ich bezahlen?', a: 'Die verfügbaren Zahlungsarten werden im Buchungsprozess angezeigt.' },
    { q: 'Wie funktioniert eine Absage?', a: 'Die verbindliche Stornoregel wird bei der Buchung transparent ausgewiesen.' }
  ];

  footerLinks = [
    { label: 'Instagram', href: '#top' },
    { label: 'TikTok', href: '#top' },
    { label: 'E-Mail', href: '#kontakt' },
    { label: 'Impressum', href: '#top' },
    { label: 'Datenschutz', href: '#top' },
    { label: 'Cookie-Einstellungen', href: '#top' }
  ];

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  toggleFaq(i: number): void {
    this.openFaq = this.openFaq === i ? -1 : i;
  }

  @HostListener('window:resize')
  onResize(): void {
    if (this.menuOpen && window.innerWidth >= 1120) this.menuOpen = false;
  }
}
