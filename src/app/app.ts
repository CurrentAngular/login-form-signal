import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { email, Field, form, required, schema } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

// Модель формы
export interface LoginFormModel {
  readonly email: string;
  readonly password: string;
}

// Предопределенная схема валидации для формы
export const loginFormSchema = schema<LoginFormModel>((rootPath) => {
  required(rootPath.email, { message: 'Enter an email' });
  email(rootPath.email, { message: 'Enter a right email' });

  required(rootPath.password, { message: 'Enter a password' });
});

@Component({
  selector: 'lf-root',
  imports: [MatFormFieldModule, MatInputModule, MatCardModule, MatButtonModule, Field, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // Сигнальная модель формы
  protected loginFormModel = signal<LoginFormModel>({
    email: '',
    password: '',
  });

  // Форма, построенная на основе сигнальной модели
  protected loginForm = form<LoginFormModel>(this.loginFormModel, loginFormSchema);
}
