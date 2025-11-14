import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { delay } from 'helpful-decorators';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('test-tslib');

  @delay(1000)
  someMethod(): void {
    console.log('This method is delayed by 1 second');
  }
}
