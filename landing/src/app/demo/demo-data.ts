export interface DemoThread {
  sub: string;
  title: string;
  score: number;
  age: string;
}

export interface DemoProduct {
  name: string;
  url: string;
  useCases: string[];
  threads: DemoThread[];
  draft: string;
  lead: { who: string; need: string; objection: string };
}

export const DEMO_PRODUCTS: DemoProduct[] = [
  {
    name: 'Ledgerly',
    url: 'ledgerly.app',
    useCases: ['Stripe → P&L', 'Monthly reports', 'No spreadsheets'],
    threads: [
      { sub: 'r/SaaS', title: 'Is there a tool that turns Stripe exports into a P&L? Spreadsheets are killing me', score: 92, age: '2h' },
      { sub: 'r/indiehackers', title: 'How do you track profit as a solo founder?', score: 74, age: '5h' },
      { sub: 'r/smallbusiness', title: 'Accountant wants monthly numbers, I have none', score: 61, age: '1d' },
    ],
    draft:
      "Had the exact same pain, so I built Ledgerly (disclosure: I'm the maker). It reads your Stripe CSV and gives you a monthly P&L. Happy to share. What do you use for expenses?",
    lead: { who: 'u/solo_saas_dan', need: 'Stripe → P&L every month', objection: 'Asked about price' },
  },
  {
    name: 'Pingcat',
    url: 'pingcat.dev',
    useCases: ['Uptime alerts', 'Status page', 'Cheap monitoring'],
    threads: [
      { sub: 'r/webdev', title: 'My side project was down 2 days and I had no idea. What do you use?', score: 89, age: '1h' },
      { sub: 'r/selfhosted', title: 'Simple uptime monitor that is not $30/month?', score: 81, age: '3h' },
      { sub: 'r/SideProject', title: 'Do I need a status page for a tiny SaaS?', score: 58, age: '9h' },
    ],
    draft:
      "That happened to me too, which is why I built Pingcat (I'm the dev, full disclosure). Free tier pings every minute and texts you. Want me to set up a check for you?",
    lead: { who: 'u/nightshift_dev', need: 'Alerts for 3 side projects', objection: 'Wants Discord alerts' },
  },
  {
    name: 'Focusly',
    url: 'focusly.io',
    useCases: ['ADHD focus', 'Body doubling', 'Deep work timer'],
    threads: [
      { sub: 'r/productivity', title: 'Pomodoro does not work for my ADHD brain. Alternatives?', score: 87, age: '4h' },
      { sub: 'r/ADHD_Programmers', title: 'Anyone tried body doubling apps for coding?', score: 79, age: '7h' },
      { sub: 'r/getdisciplined', title: 'I lose 3 hours a day to context switching', score: 55, age: '1d' },
    ],
    draft:
      "Same brain here! I built Focusly for this (I'm the maker): flexible timers plus a live body-doubling room. Free to try. What usually pulls you out of focus?",
    lead: { who: 'u/tabs_not_spaces', need: 'Focus tool for coding sessions', objection: 'Needs a Linux app' },
  },
];

export function customProduct(url: string): DemoProduct {
  const host = url.replace(/^https?:\/\//, '').replace(/\/.*$/, '') || 'yourproduct.com';
  const name = host.split('.')[0].replace(/^\w/, (c) => c.toUpperCase());
  return {
    name,
    url: host,
    useCases: ['Your core use case', 'Pain your users describe', 'Alternative they search'],
    threads: [
      { sub: 'r/SaaS', title: `Looking for something like ${name}. Any recommendations?`, score: 90, age: '1h' },
      { sub: 'r/Entrepreneur', title: 'Tired of doing this by hand every week', score: 72, age: '6h' },
      { sub: 'r/SideProject', title: 'What tools do you use for this?', score: 57, age: '1d' },
    ],
    draft: `I ran into this too and ended up building ${name} (disclosure: I'm the maker). Happy to show you how it works. What have you tried so far?`,
    lead: { who: 'u/future_customer', need: `Wants a demo of ${name}`, objection: 'None yet' },
  };
}
