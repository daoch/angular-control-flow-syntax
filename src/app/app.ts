import { Component, signal } from '@angular/core';
import { Error } from './error/error';

@Component({
  selector: 'app-root',
  imports: [Error],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular-control-flow-syntax');
}
