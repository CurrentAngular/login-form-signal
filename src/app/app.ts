import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { customError, email, Field, form, required, schema, submit } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { LoginService } from './login.service';
import { firstValueFrom } from 'rxjs';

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
  providers: [LoginService],
})
export class App {
  protected readonly service = inject(LoginService);

  // Сигнальная модель формы
  protected loginFormModel = signal<LoginFormModel>({
    email: '',
    password: '',
  });

  // Форма, построенная на основе сигнальной модели
  protected loginForm = form<LoginFormModel>(this.loginFormModel, loginFormSchema);

  onSubmit(): void {
    // submit возвращает:
    // - undefined - если отправка данных из формы - прошла успешно
    // error type - если отправка данных из формы завершилась с ошибкой
    submit(this.loginForm, async (form) => {
      try {
        await firstValueFrom(this.service.login(form().value()));
        return undefined;
      } catch (e) {
        return customError({
          message: 'Что-то пошло не так!',
        });
      }
    });
  }
}
