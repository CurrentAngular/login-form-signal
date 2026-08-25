import { Injectable } from '@angular/core';
import { LoginFormModel } from './login-form.model';
import { delay, of, throwError } from 'rxjs';

const flag = false;

@Injectable()
export class LoginService {
  login(form: LoginFormModel) {
    if (flag) {
      return of(true).pipe(delay(500));
    } else {
      return throwError(() => new Error('login failed')).pipe(delay(500));
    }
  }
}
