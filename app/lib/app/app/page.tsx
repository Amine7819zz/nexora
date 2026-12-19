"use client";

import { useEffect, useState } from "react";
import {
  PhoneCall, Bot, CalendarDays, ShieldCheck, ArrowRight, Check, Menu, X,
  MessageSquare, Clock, BarChart3, Headphones, Sparkles, Play, Phone, Globe,
  Languages, Plug, Stethoscope, Scissors, Wrench, Building2, UtensilsCrossed,
  Scale, ChevronDown, Star, Lock, Server, FileCheck2, Mic, Settings2, Rocket,
  TrendingUp, Euro, Minus, Mail
} from "lucide-react";

const plans = [
  {
    name: "Starter",
    monthly: 49,
    description: "Pour les indépendants et petites entreprises.",
    minutes: "200 minutes d'appels incluses",
    features: [
      "Assistant téléphonique IA 24h/24",
      "Numéro dédié ou renvoi d'appel",
      "Résumé de chaque appel par e-mail",
      "Tableau de bord",
      "1 utilisateur"
    ]
  },
  {
    name: "Business",
    monthly: 99,
    popular: true,
    description: "Pour les entreprises en croissance.",
    minutes: "600 minutes d'appels incluses",
    features: [
      "Toutes les fonctions Starter",
      "Prise de rendez-vous synchronisée (Google, Outlook)",
      "Confirmations et rappels par SMS",
      "Transfert intelligent vers un humain",
      "Multilingue (FR, EN, ES, DE, IT)",
      "Statistiques détaillées",
      "5 utilisateurs"
    ]
  },
  {
    name: "Enterprise",
    monthly: null,
    description: "Pour les réseaux, franchises et multi-sites.",
    minutes: "Volume d'appels personnalisé",
    features: [
      "Toutes les fonctions Business",
      "Plusieurs établissements",
      "Utilisateurs illimités et rôles",
      "API et intégrations sur mesure (CRM, logiciel métier)",
      "Voix personnalisée de marque",
      "SLA et gestionnaire de compte dédié"
    ]
  }
];

const features = [
  { icon: PhoneCall, title: "Réponse 24h/24, 7j/7", text: "Chaque appel est décroché en moins d'une seconde, même la nuit, le week-end ou quand la ligne est occupée." },
  { icon: CalendarDays, title: "Rendez-vous automatiques", text: "L'assistant consulte vos disponibilités réelles et réserve directement dans votre agenda." },
  { icon: MessageSquare, title: "SMS et suivis", text: "Confirmations, rappels anti-oubli et liens envoyés automatiquement après l'appel." },
  { icon: Languages, title: "Multilingue", text: "Votre clientèle internationale est accueillie dans sa langue, avec détection automatique." },
  { icon: Headphones, title: "Transfert vers un humain", text: "Urgence ou demande complexe ? L'appel est transféré à la bonne personne, avec le contexte." },
  { icon: BarChart3, title: "Pilotage de l'activité", text: "Transcriptions, résumés, motifs d'appel et performances dans un tableau de bord clair." },
  { icon: Mic, title: "Voix naturelle", text: "Une voix fluide et chaleureuse, qui comprend les interruptions et reformule si besoin." },
  { icon: Settings2, title: "Personnalisation totale", text: "Script d'accueil, FAQ, horaires, tarifs : l'assistant connaît votre entreprise." },
  { icon: ShieldCheck, title: "Conforme RGPD", text: "Données hébergées en Europe, chiffrées, espaces isolés par entreprise." }
];

const steps = [
  { icon: Settings2, title: "Configurez", text: "Renseignez votre activité, vos horaires et vos services. Notre IA génère votre assistant en quelques minutes." },
  { icon: Phone, title: "Connectez votre ligne", text: "Activez un simple renvoi d'appel depuis votre numéro actuel, ou obtenez un nouveau numéro." },
  { icon: Rocket, title: "Laissez l'IA travailler", text: "Votre assistant répond, qualifie, réserve et vous envoie un résumé de chaque appel." }
];

const sectors = [
  { icon: Stethoscope, name: "Santé", text: "Cabinets médicaux, dentistes, kinés : gestion des rendez-vous et filtrage des urgences." },
  { icon: Scissors, name: "Beauté & bien-être", text: "Salons de coiffure, instituts, spas : réservations pendant que vous êtes avec vos clients." },
  { icon: Wrench, name: "Artisans", text: "Plombiers, électriciens, garages : prise de demandes et devis même sur chantier." },
  { icon: Building2, name: "Immobilier", text: "Agences : qualification des acheteurs et organisation des visites." },
  { icon: UtensilsCrossed, name: "Restauration", text: "Réservations de tables, horaires, menus et commandes à emporter." },
  { icon: Scale, name: "Juridique & conseil", text: "Avocats, comptables : prise de contact confidentielle et premier tri des demandes." }
];

const integrations = ["Google Agenda", "Outlook", "Calendly", "Doctolib*", "HubSpot", "Salesforce", "Zapier", "Make", "Slack", "WhatsApp", "Stripe", "Webhooks / API"];

const comparison = [
  ["Disponibilité", "24h/24, 7j/7", "Heures de bureau", "Variable"],
  ["Coût mensuel", "Dès 49 €", "≈ 2 000 € +", "≈ 150–400 €"],
  ["Appels simultanés", "Illimités", "1", "Limité"],
  ["Prise de RDV dans l'agenda", true, true, "Parfois"],
  ["Multilingue", true, false, false],
  ["Résumé et statistiques", true, false, false],
  ["Mise en place", "10 minutes", "Recrutement", "Plusieurs jours"]
];

const testimonials = [
  { name: "Dr. Claire M.", role: "Médecin généraliste", text: "Mon secrétariat ne sature plus le matin. Les patients obtiennent un rendez-vous immédiatement." },
  { name: "Karim B.", role: "Gérant d'un garage", text: "Avant, je ratais les appels sous les voitures. Maintenant je reçois un résumé clair et je rappelle les bons clients." },
  { name: "Sophie L.", role: "Salon de coiffure", text: "Les réservations du soir et du dimanche représentent une vraie part de mon chiffre." }
];

const faqs = [
  { q: "Mes clients vont-ils savoir qu'ils parlent à une IA ?", a: "Par transparence, l'assistant se présente comme l'assistant virtuel de votre entreprise. Sa voix naturelle et sa compréhension fine rendent l'échange fluide et agréable." },
  { q: "Dois-je changer de numéro de téléphone ?", a: "Non. Vous gardez votre numéro et activez un renvoi d'appel (en cas de non-réponse, d'occupation ou permanent). Vous pouvez aussi obtenir un nouveau numéro." },
  { q: "Que se passe-t-il si l'IA ne sait pas répondre ?", a: "Elle prend un message détaillé, propose un rappel ou transfère l'appel vers un membre de votre équipe selon les règles que vous définissez." },
  { q: "Mes données sont-elles sécurisées ?", a: "Oui. Les données sont hébergées dans l'Union européenne, chiffrées en transit et au repos, et traitées conformément au RGPD. Vous restez propriétaire de vos données." },
  { q: "Que se passe-t-il si je dépasse mes minutes ?", a: "Vous êtes prévenu à 80 % de consommation. Les minutes supplémentaires sont facturées à l'usage, ou vous pouvez changer d'offre à tout moment." },
  { q: "Y a-t-il un engagement ?", a: "Aucun. Les offres mensuelles sont sans engagement et résiliables en un clic. L'essai gratuit ne nécessite pas de carte bancaire." }
];

const demoScript = [
  { from: "bot", text: "Bonjour, Cabinet Dupont, je suis l'assistante virtuelle. Comment puis-je vous aider ?" },
  { from: "user", text: "Bonjour, je voudrais prendre rendez-vous pour jeudi." },
  { from: "bot", text: "Bien sûr. Jeudi, j'ai deux créneaux : 10h30 ou 15h. Lequel vous convient ?" },
  { from: "user", text: "15h, c'est parfait." },
  { from: "bot", text: "C'est noté pour jeudi à 15h. Je vous envoie une confirmation par SMS. Puis-je avoir votre nom ?" },
  { from: "user", text: "Martin, Julie Martin." },
  { from: "bot", text: "Merci Madame Martin, votre rendez-vous est confirmé. Bonne journée !" }
];

function SectionTitle({ kicker, title, sub, center = false }: { kicker: string; title: React.ReactNode; sub?: string; center?: boolean }) {
  return (
    <div className={`mb-16 ${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      <p className="mb-4 text-sm font-semibold tracking-widest text-violet-400">{kicker}</p>
      <h2 className="text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
      {sub && <p className="mt-5 text-lg text-gray-400">{sub}</p>}
    </div>
  );
}

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <Check className="mx-auto text-green-400" size={20} />;
  if (v === false) return <Minus className="mx-auto text-gray-600" size={20} />;
  return <span>{v}</span>;
}

function RoiCalculator() {
  const [calls, setCalls] = useState(15);
  const [missed, setMissed] = useState(30);
  const [value, setValue] = useState(80);
  const lostPerMonth = Math.round(calls * 22 * (missed / 100) * 0.4 * value);

  const Slider = ({ label, val, set, min, max, step, suffix }: any) => (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-gray-400">{label}</span>
        <span className="font-semibold">{val}{suffix}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={val}
        onChange={e => set(Number(e.target.value))} className="w-full accent-violet-500" />
    </div>
  );

  return (
    <div className="grid gap-8 rounded-3xl border border-white/10 bg-[#101625] p-8 md:grid-cols-2 md:p-12">
      <div className="space-y-7">
        <Slider label="Appels reçus par jour" val={calls} set={setCalls} min={1} max={100} step={1} suffix="" />
        <Slider label="Part d'appels manqués" val={missed} set={setMissed} min={5} max={70} step={5} suffix=" %" />
        <Slider label="Valeur moyenne d'un client" val={value} set={setValue} min={20} max={1000} step={10} suffix=" €" />
        <p className="text-xs text-gray-500">Estimation basée sur 22 jours ouvrés et 40 % d'appels manqués convertibles. Résultat indicatif.</p>
      </div>
      <div className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/10 p-8 text-center">
        <TrendingUp className="mb-4 text-violet-300" size={34} />
        <p className="text-gray-300">Chiffre d'affaires potentiellement perdu chaque mois</p>
        <p className="my-4 text-5xl font-bold">{lostPerMonth.toLocaleString("fr-FR")} €</p>
        <p className="text-sm text-gray-400">Soit environ {(lostPerMonth * 12).toLocaleString("fr-FR")} € par an.</p>
        <a href="/signup" className="mt-7 rounded-xl bg-violet-600 px-6 py-3 font-semibold hover:bg-violet-500">
          Récupérer ces appels <ArrowRight className="ml-1 inline" size={16} />
        </a>
      </div>
    </div>
  );
}
