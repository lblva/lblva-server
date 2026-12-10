import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from './components/card/card';

@Component({
  imports: [Card],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('eerste-app');

  cards = [
    {
      title: 'Happy',
      content: 'You make me smile every single day!',
    },
    {
      title: 'Sad',
      content: 'Sometimes it is okay not to be okay.',
    },
    {
      title: 'Angry',
      content: 'I need some time to calm down.',
    },
    {
      title: 'Cute',
      content: 'You are the cutest person ever!',
    },
    {
      title: 'Happy',
      content: 'Today is going to be a wonderful day!',
    },
    {
      title: 'Cute',
      content: 'Sending you a virtual hug!',
    },
    {
      title: 'Sad',
      content: 'Tomorrow is a new beginning.',
    },
    {
      title: 'Angry',
      content: 'I need a little space right now.',
    },
  ];
}
