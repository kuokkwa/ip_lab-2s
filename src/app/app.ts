import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  template: `
    <h1>Welcome to {{name}}!<h1>
    <p>Hello world</p>
  `,
})
export class App {
  protected readonly title = signal('ng-app');
  name = "Веб-сайт";
}
