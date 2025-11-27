import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { email, Field, form, required } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

export interface LoginFormModel {
  readonly email: string;
  readonly password: string;
}

@Component({
  selector: 'lf-root',
  imports: [MatFormFieldModule, MatInputModule, MatCardModule, MatButtonModule, Field, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected loginFormModel = signal<LoginFormModel>({
    email: '',
    password: '',
  });

  protected loginForm = form<LoginFormModel>(this.loginFormModel, (rootPath) => {
    required(rootPath.email, { message: 'Enter an email' });
    email(rootPath.email, { message: 'Enter a right email' });

    required(rootPath.password, { message: 'Enter a password' });
  });
}
