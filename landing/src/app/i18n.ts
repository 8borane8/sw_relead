export type Lang = 'en' | 'fr';

type Ok = 'yes' | 'no' | 'part';
interface Cell { ok: Ok; text: string; soon?: string }

const SOON = 'Q1 2027';

const stagesBase = [
  { key: 'validate', soon: SOON, icon: 'lightbulb', steps: ['edit_note', 'query_stats', 'thumb_up'] },
  { key: 'sell', soon: '', icon: 'local_fire_department', steps: ['link', 'radar', 'forum', 'handshake', 'travel_explore'] },
  { key: 'listen', soon: SOON, icon: 'hearing', steps: ['reviews', 'add_task', 'visibility'] },
];

const okMatrix: [Ok, Ok, Ok][] = [
  ['part', 'no', 'yes'],
  ['part', 'yes', 'yes'],
  ['part', 'no', 'yes'],
  ['no', 'no', 'yes'],
  ['no', 'no', 'yes'],
  ['no', 'no', 'yes'],
  ['no', 'no', 'yes'],
  ['part', 'no', 'yes'],
  ['yes', 'no', 'yes'],
];
const soonRows = [0, 7];

const en = {
  nav: { how: 'How it works', features: 'Features', pricing: 'Pricing', faq: 'FAQ', cta: 'Get early access' },
  heroLines: ['Know it sells.', 'Find who buys.', 'Hear what they want.'],
  heroSub: 'Relead checks the market before you build, finds your buyers on Reddit after, and keeps listening once you launch.',
  heroHow: 'How it works',
  heroFine: ['No bots', 'No fake accounts', 'No cold DMs'],
  howTitle: ['One copilot.', 'Three stages.'],
  availableNow: 'Available at launch',
  stages: [
    { when: 'Before you build', name: 'Validate', tagline: 'Don’t build in the dark.', steps: [
      ['Describe your idea', 'A few lines is enough.'],
      ['See the demand', 'Who has the problem, how often, and where they talk about it.'],
      ['Decide', 'Build it, tweak it, or skip it. With evidence.'],
    ] },
    { when: 'Once it’s built', name: 'Sell', tagline: 'Zero cold DMs.', steps: [
      ['Paste your URL', 'We learn what you solve. No keyword lists.'],
      ['Spot the intent', 'Real people, real problems, scored for buying intent.'],
      ['Reply like a human', 'Honest drafts. You approve. You post.'],
      ['Catch the hot lead', 'We follow the thread and ping you when they’re ready.'],
      ['Get found on Google & ChatGPT', 'Show up where people search and ask AI for answers.'],
    ] },
    { when: 'After launch', name: 'Listen', tagline: 'Know what to build next.', steps: [
      ['User feedback', 'What people say about your product, good and bad.'],
      ['Feature requests', 'Collected, grouped and ranked by demand.'],
      ['Competitors & market', 'Their praise, their complaints, and where demand is moving.'],
    ] },
  ],
  featTitle: ['Sell on Reddit.', 'Keep your account.'],
  featSub: 'Reddit is wiping out marketing bots. Relead is built to stay on the right side.',
  cols: ['Alert tools', 'Auto-posting bots', 'Relead'],
  rows: [
    ['Validates your idea', 'Manual digging', 'No', 'Demand report'],
    ['Finds buyers', 'Keyword matches', 'Scored', 'Scored on your product'],
    ['Who posts', 'You, from scratch', 'Fake accounts', 'You, from a draft'],
    ['Replies', 'None', 'Same pitch everywhere', 'Tailored, disclosed'],
    ['Follows the conversation', 'No', 'No', 'Suggests next message'],
    ['Hands you the lead', 'No', 'No', 'With full context'],
    ['Google & ChatGPT visibility', 'No', 'No', 'Growth plan'],
    ['Feedback & competitor watch', 'Raw keyword alerts', 'No', 'Grouped and ranked'],
    ['Automated ban risk', 'None', 'High', 'Very low'],
  ],
  priceTitle: ['Priced for', 'tiny products.'],
  recommended: 'Recommended',
  perMonth: '/month',
  joinWaitlist: 'Join the waitlist',
  plans: [
    ['Up to 3 leads / month', 'Reply drafts you post yourself', '-No posting automation'],
    ['Up to 30 leads / month', 'Everything in Explorer', 'Follow-ups and lead handoff'],
    ['Up to 100 leads / month', 'Everything in Builder', 'Google & ChatGPT visibility', 'Monthly reports'],
  ],
  faqTitle: 'Fair questions.',
  faqs: [
    ['Can I use Relead before building anything?', 'Soon. Market checks arrive in Q1 2027: describe your idea and Relead shows you whether people are asking for it, and where.'],
    ['Does Relead post for me?', 'No. Relead drafts, you post from your own account. You stay in control, your account stays safe.'],
    ['Will I get banned?', 'Relead is built around Reddit’s rules: real accounts, disclosed replies, no bulk posting, no cold DMs, and a check of each subreddit’s rules. Moderators can still remove self-promotion they don’t like, so Relead flags strict communities before you post.'],
    ['Why not keyword alerts + ChatGPT?', 'Alerts find posts. Relead understands your product, scores intent, follows the conversation and tells you when someone is ready to buy.'],
    ['Only Reddit?', 'Reddit first. Hacker News, X, Discord and forums are next.'],
    ['Affiliated with Reddit?', 'No. Relead is independent and not endorsed by Reddit, Inc.'],
  ],
  ctaTitle: ['Your buyers are', 'already talking.'],
  ctaSub: 'Be first in line.',
  emailPh: 'you@yourproduct.com',
  emailLabel: 'Your email',
  emailErr: 'Please enter a valid email.',
  thanks: 'You’re on the list. Talk soon!',
  footer: 'Made at Startup Weekend Côte d’Azur 2026 · Not affiliated with Reddit, Inc.',
  meta: {
    title: 'Relead · Know it sells. Find who buys.',
    desc: 'Relead checks the market for your idea, finds your buyers on Reddit, and keeps listening to users and competitors after launch.',
  },
  switchTo: 'Passer en français',
};

const fr: typeof en = {
  nav: { how: 'Comment ça marche', features: 'Fonctionnalités', pricing: 'Tarifs', faq: 'FAQ', cta: 'Accès anticipé' },
  heroLines: ['Sachez si ça se vend.', 'Trouvez qui achète.', 'Écoutez ce qu’ils veulent.'],
  heroSub: 'Relead vérifie le marché avant que vous construisiez, trouve vos acheteurs sur Reddit ensuite, et reste à l’écoute après le lancement.',
  heroHow: 'Comment ça marche',
  heroFine: ['Pas de bots', 'Pas de faux comptes', 'Pas de DM à froid'],
  howTitle: ['Un copilote.', 'Trois étapes.'],
  availableNow: 'Disponible au lancement',
  stages: [
    { when: 'Avant de construire', name: 'Valider', tagline: 'Ne construisez pas à l’aveugle.', steps: [
      ['Décrivez votre idée', 'Quelques lignes suffisent.'],
      ['Mesurez la demande', 'Qui a le problème, à quelle fréquence, et où on en parle.'],
      ['Décidez', 'Construire, ajuster ou abandonner. Preuves à l’appui.'],
    ] },
    { when: 'Une fois construit', name: 'Vendre', tagline: 'Zéro DM à froid.', steps: [
      ['Collez votre URL', 'On comprend ce que vous résolvez. Pas de listes de mots-clés.'],
      ['Repérez l’intention', 'De vraies personnes, de vrais problèmes, notés selon leur intention d’achat.'],
      ['Répondez comme un humain', 'Des brouillons honnêtes. Vous validez. Vous publiez.'],
      ['Captez le lead chaud', 'On suit la discussion et on vous prévient quand il est prêt.'],
      ['Soyez visible sur Google et ChatGPT', 'Apparaissez là où les gens cherchent et interrogent l’IA.'],
    ] },
    { when: 'Après le lancement', name: 'Écouter', tagline: 'Sachez quoi construire ensuite.', steps: [
      ['Retours utilisateurs', 'Ce que les gens disent de votre produit, en bien comme en mal.'],
      ['Demandes de fonctionnalités', 'Collectées, regroupées et classées par demande.'],
      ['Concurrents et marché', 'Leurs points forts, leurs critiques, et où va la demande.'],
    ] },
  ],
  featTitle: ['Vendez sur Reddit.', 'Gardez votre compte.'],
  featSub: 'Reddit élimine les bots marketing. Relead est conçu pour rester du bon côté.',
  cols: ['Outils d’alerte', 'Bots de publication', 'Relead'],
  rows: [
    ['Valide votre idée', 'Recherche manuelle', 'Non', 'Rapport de demande'],
    ['Trouve des acheteurs', 'Mots-clés', 'Notés', 'Notés selon votre produit'],
    ['Qui publie', 'Vous, de zéro', 'Faux comptes', 'Vous, à partir d’un brouillon'],
    ['Réponses', 'Aucune', 'Le même pitch partout', 'Personnalisées, transparentes'],
    ['Suit la conversation', 'Non', 'Non', 'Suggère le prochain message'],
    ['Vous transmet le lead', 'Non', 'Non', 'Avec tout le contexte'],
    ['Visibilité Google et ChatGPT', 'Non', 'Non', 'Offre Growth'],
    ['Veille retours et concurrents', 'Alertes brutes', 'Non', 'Regroupée et classée'],
    ['Risque de bannissement automatique', 'Aucun', 'Élevé', 'Très faible'],
  ],
  priceTitle: ['Des prix pensés pour', 'les petits produits.'],
  recommended: 'Recommandé',
  perMonth: '/mois',
  joinWaitlist: 'Rejoindre la liste',
  plans: [
    ['Jusqu’à 3 leads / mois', 'Brouillons de réponse que vous publiez', '-Pas d’automatisation de publication'],
    ['Jusqu’à 30 leads / mois', 'Tout Explorer', 'Relances et transmission des leads'],
    ['Jusqu’à 100 leads / mois', 'Tout Builder', 'Visibilité Google et ChatGPT', 'Rapports mensuels'],
  ],
  faqTitle: 'Questions légitimes.',
  faqs: [
    ['Puis-je utiliser Relead avant de construire quoi que ce soit ?', 'Bientôt. L’étude de marché arrive au T1 2027 : décrivez votre idée et Relead vous montre si des gens la demandent, et où.'],
    ['Relead publie-t-il à ma place ?', 'Non. Relead rédige, vous publiez depuis votre propre compte. Vous gardez le contrôle, votre compte reste en sécurité.'],
    ['Vais-je être banni ?', 'Relead est conçu autour des règles de Reddit : vrais comptes, réponses transparentes, pas de publication en masse, pas de DM à froid, et une vérification des règles de chaque subreddit. Les modérateurs peuvent toujours retirer l’autopromotion qui ne leur plaît pas, donc Relead signale les communautés strictes avant que vous publiiez.'],
    ['Pourquoi pas des alertes par mots-clés + ChatGPT ?', 'Les alertes trouvent des posts. Relead comprend votre produit, note l’intention, suit la conversation et vous dit quand quelqu’un est prêt à acheter.'],
    ['Seulement Reddit ?', 'Reddit d’abord. Hacker News, X, Discord et les forums ensuite.'],
    ['Lié à Reddit ?', 'Non. Relead est indépendant et n’est pas approuvé par Reddit, Inc.'],
  ],
  ctaTitle: ['Vos acheteurs', 'parlent déjà.'],
  ctaSub: 'Soyez les premiers.',
  emailPh: 'vous@votreproduit.com',
  emailLabel: 'Votre e-mail',
  emailErr: 'Merci de saisir un e-mail valide.',
  thanks: 'Vous êtes sur la liste. À très vite !',
  footer: 'Créé au Startup Weekend Côte d’Azur 2026 · Non affilié à Reddit, Inc.',
  meta: {
    title: 'Relead · Sachez si ça se vend. Trouvez qui achète.',
    desc: 'Relead vérifie le marché pour votre idée, trouve vos acheteurs sur Reddit et reste à l’écoute des utilisateurs et des concurrents après le lancement.',
  },
  switchTo: 'Switch to English',
};

const soonLabel: Record<Lang, string> = { en: SOON, fr: 'T1 2027' };
const planBase = [
  { key: 'explorer', name: 'Explorer', price: 19 },
  { key: 'builder', name: 'Builder', price: 49 },
  { key: 'growth', name: 'Growth', price: 129 },
];

/** Builds the page content for one language. */
export function content(lang: Lang) {
  const d = lang === 'fr' ? fr : en;
  const soon = soonLabel[lang];
  return {
    ...d,
    stages: stagesBase.map((b, i) => ({
      key: b.key,
      icon: b.icon,
      soon: b.soon ? soon : '',
      when: d.stages[i].when,
      name: d.stages[i].name,
      tagline: d.stages[i].tagline,
      steps: b.steps.map((icon, j) => ({ icon, title: d.stages[i].steps[j][0], text: d.stages[i].steps[j][1] })),
    })),
    comparison: d.rows.map((r, i) => {
      const cells: Cell[] = [1, 2, 3].map((c) => ({ ok: okMatrix[i][c - 1], text: r[c] }));
      if (soonRows.includes(i)) cells[2].soon = soon;
      return { label: r[0], cells };
    }),
    plans: planBase.map((p, i) => ({
      ...p,
      features: d.plans[i].map((f) => (f.startsWith('-') ? { text: f.slice(1), off: true } : { text: f, off: false })),
    })),
    faqs: d.faqs.map(([q, a]) => ({ q, a })),
  };
}

export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem('relead-lang');
    if (saved === 'en' || saved === 'fr') return saved;
  } catch {}
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}
