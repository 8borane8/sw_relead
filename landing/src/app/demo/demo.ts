import { Component, OnDestroy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DEMO_PRODUCTS, DemoProduct, customProduct } from './demo-data';

type Stage = 'idle' | 'reading' | 'threads' | 'draft' | 'posted' | 'lead';

/** Interactive, fully simulated walk-through of the Relead loop. */
@Component({
  selector: 'app-demo',
  imports: [FormsModule, MatButtonModule, MatChipsModule, MatIconModule, MatProgressBarModule, MatTooltipModule],
  templateUrl: './demo.html',
  styleUrl: './demo.scss',
})
export class Demo implements OnDestroy {
  protected readonly examples = DEMO_PRODUCTS;
  protected readonly url = signal(DEMO_PRODUCTS[0].url);
  protected readonly product = signal<DemoProduct>(DEMO_PRODUCTS[0]);
  protected readonly stage = signal<Stage>('idle');
  protected readonly shownThreads = signal(0);

  private readonly order: Stage[] = ['idle', 'reading', 'threads', 'draft', 'posted', 'lead'];
  protected readonly step = computed(() => this.order.indexOf(this.stage()));
  private timers: ReturnType<typeof setTimeout>[] = [];

  pick(p: DemoProduct): void {
    this.url.set(p.url);
    this.run(p);
  }

  submit(): void {
    const value = this.url().trim();
    const match = DEMO_PRODUCTS.find((p) => value.includes(p.url));
    this.run(match ?? customProduct(value));
  }

  approve(): void {
    this.stage.set('posted');
    this.later(() => this.stage.set('lead'), 1600);
  }

  reset(): void {
    this.clear();
    this.stage.set('idle');
    this.shownThreads.set(0);
  }

  private run(p: DemoProduct): void {
    this.clear();
    this.product.set(p);
    this.shownThreads.set(0);
    this.stage.set('reading');
    this.later(() => this.stage.set('threads'), 1300);
    p.threads.forEach((_, i) => this.later(() => this.shownThreads.set(i + 1), 1500 + i * 450));
    this.later(() => this.stage.set('draft'), 1500 + p.threads.length * 450 + 500);
  }

  private later(fn: () => void, ms: number): void {
    this.timers.push(setTimeout(fn, ms));
  }

  private clear(): void {
    this.timers.forEach(clearTimeout);
    this.timers = [];
  }

  ngOnDestroy(): void {
    this.clear();
  }
}
