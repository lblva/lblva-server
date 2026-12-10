import { Component, input, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  title = input<string>('');
  content = input<string>('');

  copied = signal(false);

  async copyContent() {
    await navigator.clipboard.writeText(this.content());

    this.copied.set(true);

    setTimeout(() => {
      this.copied.set(false);
    }, 1000);
  }
}
