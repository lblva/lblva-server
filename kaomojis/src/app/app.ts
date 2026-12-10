import { Component, signal, computed } from '@angular/core';
import cardsData from './data/cards.json';
import { Card } from './components/card/card';

@Component({
  imports: [Card],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('eerste-app');

  cards = cardsData;

  selectedCategory = signal('All');

  filteredCards = computed(() => {
    const category = this.selectedCategory();

    if (category === 'All') {
      return this.cards;
    }

    return this.cards.filter((card) => card.title === category);
  });

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }
}
