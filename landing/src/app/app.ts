import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSliderModule } from '@angular/material/slider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Demo } from './demo/demo';
import { Reveal } from './shared/reveal.directive';

@Component({
  selector: 'app-root',
  imports: [
    FormsModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatCardModule,
    MatExpansionModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSliderModule,
    MatSnackBarModule,
    MatToolbarModule,
    Demo,
    Reveal,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit, OnDestroy {
  private readonly snack = inject(MatSnackBar);

  /** Rotating word in the hero headline. */
  protected readonly words = ['buyers.', 'first users.', 'warm leads.', 'next 100 customers.'];
  protected readonly wordIndex = signal(0);

  protected readonly steps = [
    { icon: 'link', title: 'Paste your URL', text: 'We learn what you solve. No keyword lists.' },
    { icon: 'radar', title: 'Spot the intent', text: 'Real people, real problems, scored for buying intent.' },
    { icon: 'forum', title: 'Reply like a human', text: 'Honest drafts. You approve. You post.' },
    { icon: 'local_fire_department', title: 'Catch the hot lead', text: 'We follow the thread and ping you when they’re ready.' },
  ];
  protected readonly activeStep = signal(0);

  protected readonly mode = signal<'bot' | 'relead'>('relead');
  protected readonly comparison = {
    bot: [
      { icon: 'smart_toy', text: 'Fake accounts post for you' },
      { icon: 'content_copy', text: 'Same pitch, 50 subreddits' },
      { icon: 'mail', text: 'Cold DMs nobody asked for' },
      { icon: 'block', text: 'Banned by Tuesday' },
    ],
    relead: [
      { icon: 'person', text: 'Your account, your voice' },
      { icon: 'tune', text: 'Every reply tailored and approved' },
      { icon: 'front_hand', text: 'DMs only when they ask' },
      { icon: 'verified_user', text: 'Disclosed, rule-aware, ban-safe' },
    ],
  };

  protected readonly leadsWanted = signal(40);
  protected readonly recommended = computed(() => (this.leadsWanted() <= 50 ? 'builder' : 'pro'));

  protected readonly faqs = [
    { q: 'Does Relead post for me?', a: 'No. Relead drafts, you post from your own account. You stay in control, your account stays safe.' },
    { q: 'Will I get banned?', a: 'Relead is built around Reddit’s rules: real accounts, disclosed replies, no bulk posting, no cold DMs, and a check of each subreddit’s rules.' },
    { q: 'Why not keyword alerts + ChatGPT?', a: 'Alerts find posts. Relead understands your product, scores intent, follows the conversation and tells you when someone is ready to buy.' },
    { q: 'Only Reddit?', a: 'Reddit first. Hacker News, X, Discord and forums are next.' },
    { q: 'Affiliated with Reddit?', a: 'No. Relead is independent and not endorsed by Reddit, Inc.' },
  ];

  protected readonly email = signal('');
  protected readonly joined = signal(false);

  private timers: ReturnType<typeof setInterval>[] = [];

  ngOnInit(): void {
    this.timers.push(setInterval(() => this.wordIndex.update((i) => (i + 1) % this.words.length), 2400));
    this.timers.push(setInterval(() => this.activeStep.update((i) => (i + 1) % this.steps.length), 3200));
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
