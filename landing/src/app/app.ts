import { Component, OnDestroy, OnInit, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Reveal } from './shared/reveal.directive';
import { Lang, content, detectLang } from './i18n';

@Component({
  selector: 'app-root',
  imports: [
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatExpansionModule,
    MatIconModule,
    MatSnackBarModule,
    MatToolbarModule,
    Reveal,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit, OnDestroy {
  private readonly snack = inject(MatSnackBar);

  protected readonly lang = signal<Lang>(detectLang());
  protected readonly t = computed(() => content(this.lang()));
  protected readonly heroIndex = signal(0);
  protected readonly recommended = signal('builder');

  constructor() {
    effect(() => {
      const t = this.t();
      document.documentElement.lang = this.lang();
      document.title = t.meta.title;
      document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.desc);
    });
  }

  toggleLang(): void {
    const next: Lang = this.lang() === 'fr' ? 'en' : 'fr';
    this.lang.set(next);
    try {
      localStorage.setItem('relead-lang', next);
    } catch {}
  }

  protected readonly email = signal('');
  protected readonly joined = signal(false);

  private timers: ReturnType<typeof setInterval>[] = [];

  ngOnInit(): void {
    this.timers.push(setInterval(() => this.heroIndex.update((i) => (i + 1) % 3), 2200));
  }

  ngOnDestroy(): void {
    this.timers.forEach(clearInterval);
  }

  joinWaitlist(): void {
    // TODO: send to a real backend (Supabase, Formspree...).
    this.joined.set(true);
    this.snack.open(this.t().thanks, 'OK', { duration: 4000 });
  }
}
