import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatSliderModule } from '@angular/material/slider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Reveal } from './shared/reveal.directive';

@Component({
  selector: 'app-root',
  imports: [
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatExpansionModule,
    MatIconModule,
    MatSliderModule,
    MatSnackBarModule,
    MatToolbarModule,
    Reveal,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit, OnDestroy {
  private readonly snack = inject(MatSnackBar);

  /** Hero lines, highlighted one after another. */
  protected readonly heroLines = ['Know it sells.', 'Find who buys.', 'Hear what they want.'];
  protected readonly heroIndex = signal(0);

  protected readonly stages = [
    {
      key: 'validate', soon: 'Q1 2027', icon: 'lightbulb', when: 'Before you build', name: 'Validate',
      tagline: 'Don’t build in the dark.',
      steps: [
        { icon: 'edit_note', title: 'Describe your idea', text: 'A few lines is enough.' },
        { icon: 'query_stats', title: 'See the demand', text: 'Who has the problem, how often, and where they talk about it.' },
        { icon: 'thumb_up', title: 'Decide', text: 'Build it, tweak it, or skip it. With evidence.' },
      ],
    },
    {
      key: 'sell', soon: '', icon: 'local_fire_department', when: 'Once it’s built', name: 'Sell',
      tagline: 'Zero cold DMs.',
      steps: [
        { icon: 'link', title: 'Paste your URL', text: 'We learn what you solve. No keyword lists.' },
        { icon: 'radar', title: 'Spot the intent', text: 'Real people, real problems, scored for buying intent.' },
        { icon: 'forum', title: 'Reply like a human', text: 'Honest drafts. You approve. You post.' },
        { icon: 'handshake', title: 'Catch the hot lead', text: 'We follow the thread and ping you when they’re ready.' },
        { icon: 'travel_explore', title: 'Get found on Google & ChatGPT', text: 'Show up where people search and ask AI for answers.' },
      ],
    },
    {
      key: 'listen', soon: 'Q1 2027', icon: 'hearing', when: 'After launch', name: 'Listen',
      tagline: 'Know what to build next.',
      steps: [
        { icon: 'reviews', title: 'User feedback', text: 'What people say about your product, good and bad.' },
        { icon: 'add_task', title: 'Feature requests', text: 'Collected, grouped and ranked by demand.' },
        { icon: 'visibility', title: 'Competitors & market', text: 'Their praise, their complaints, and where demand is moving.' },
      ],
    },
  ];

  protected readonly comparison = [
    { label: 'Validates your idea', alerts: { ok: 'part', text: 'Manual digging' }, bots: { ok: 'no', text: 'No' }, relead: { ok: 'yes', text: 'Demand report', soon: 'Q1 2027' } },
    { label: 'Finds buyers', alerts: { ok: 'part', text: 'Keyword matches' }, bots: { ok: 'yes', text: 'Scored' }, relead: { ok: 'yes', text: 'Scored on your product' } },
    { label: 'Who posts', alerts: { ok: 'part', text: 'You, from scratch' }, bots: { ok: 'no', text: 'Fake accounts' }, relead: { ok: 'yes', text: 'You, from a draft' } },
    { label: 'Replies', alerts: { ok: 'no', text: 'None' }, bots: { ok: 'no', text: 'Same pitch everywhere' }, relead: { ok: 'yes', text: 'Tailored, disclosed' } },
    { label: 'Follows the conversation', alerts: { ok: 'no', text: 'No' }, bots: { ok: 'no', text: 'No' }, relead: { ok: 'yes', text: 'Suggests next message' } },
    { label: 'Hands you the lead', alerts: { ok: 'no', text: 'No' }, bots: { ok: 'no', text: 'No' }, relead: { ok: 'yes', text: 'With full context' } },
    { label: 'Google & ChatGPT visibility', alerts: { ok: 'no', text: 'No' }, bots: { ok: 'no', text: 'No' }, relead: { ok: 'yes', text: 'Growth plan' } },
    { label: 'Feedback & competitor watch', alerts: { ok: 'part', text: 'Raw keyword alerts' }, bots: { ok: 'no', text: 'No' }, relead: { ok: 'yes', text: 'Grouped and ranked', soon: 'Q1 2027' } },
    { label: 'Automated ban risk', alerts: { ok: 'yes', text: 'None' }, bots: { ok: 'no', text: 'High' }, relead: { ok: 'yes', text: 'Very low' } },
  ];

  protected readonly plans = [
    {
      key: 'explorer', name: 'Explorer', price: 19, max: 3,
      features: [
        { text: 'Up to 3 leads / month' },
        { text: 'Reply drafts you post yourself' },
        { text: 'No posting automation', off: true },
      ],
    },
    {
      key: 'builder', name: 'Builder', price: 49, max: 30,
      features: [
        { text: 'Up to 30 leads / month' },
        { text: 'Everything in Explorer' },
        { text: 'Follow-ups and lead handoff' },
      ],
    },
    {
      key: 'growth', name: 'Growth', price: 129, max: 100,
      features: [
        { text: 'Up to 100 leads / month' },
        { text: 'Everything in Builder' },
        { text: 'Google & ChatGPT visibility' },
        { text: 'Monthly reports' },
      ],
    },
  ];
  protected readonly leadsWanted = signal(20);
  protected readonly recommended = computed(
    () => (this.plans.find((p) => this.leadsWanted() <= p.max) ?? this.plans[this.plans.length - 1]).key,
  );

  protected readonly faqs = [
    { q: 'Can I use Relead before building anything?', a: 'Soon. Market checks arrive in Q1 2027: describe your idea and Relead shows you whether people are asking for it, and where.' },
    { q: 'Does Relead post for me?', a: 'No. Relead drafts, you post from your own account. You stay in control, your account stays safe.' },
    { q: 'Will I get banned?', a: 'Relead is built around Reddit’s rules: real accounts, disclosed replies, no bulk posting, no cold DMs, and a check of each subreddit’s rules. Moderators can still remove self-promotion they don’t like, so Relead flags strict communities before you post.' },
    { q: 'Why not keyword alerts + ChatGPT?', a: 'Alerts find posts. Relead understands your product, scores intent, follows the conversation and tells you when someone is ready to buy.' },
    { q: 'Only Reddit?', a: 'Reddit first. Hacker News, X, Discord and forums are next.' },
    { q: 'Affiliated with Reddit?', a: 'No. Relead is independent and not endorsed by Reddit, Inc.' },
  ];

  protected readonly email = signal('');
  protected readonly joined = signal(false);

  private timers: ReturnType<typeof setInterval>[] = [];

  ngOnInit(): void {
    this.timers.push(setInterval(() => this.heroIndex.update((i) => (i + 1) % this.heroLines.length), 2200));
  }

  ngOnDestroy(): void {
    this.timers.forEach(clearInterval);
  }

  joinWaitlist(): void {
    // TODO: send to a real backend (Supabase, Formspree...).
    this.joined.set(true);
    this.snack.open('You’re on the list. Talk soon!', 'OK', { duration: 4000 });
  }
}
