import { Component, signal } from '@angular/core';

@Component({
  selector: 'lf-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('login-form-signal');
}
