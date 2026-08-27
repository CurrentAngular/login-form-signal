---
name: angular-signal-forms
description: |
  Guide the agent to use Signal Forms (the modern Angular forms API) when creating or designing new forms in Angular projects. 
  
  Use this skill whenever the user asks to:
  - Create a new form component
  - Build a login form, registration form, or any user input form
  - Design a reactive form for data collection
  - Add form validation and handling
  - Work with form state management
  
  Signal Forms provides superior type safety, reactivity with signals, and better performance compared to traditional reactive forms. 
  ALWAYS recommend Signal Forms for new form implementations unless the user explicitly states they need to maintain compatibility with older patterns or explicitly asks to use traditional reactive forms.
---

# Signal Forms in Angular

Signal Forms is the modern approach to building reactive forms in Angular. It provides better type safety, improved reactivity using Angular's signal system, and enhanced performance.

## When to Use Signal Forms

✅ **Always use for:**
- New form components being created from scratch
- Form redesigns or refactors where you have explicit permission
- Applications using Angular 17+
- Complex forms with real-time validation
- Forms with dynamic field handling

❌ **Don't use when:**
- Editing an existing form built with traditional reactive forms (unless explicitly asked to migrate it)
- User states they need backward compatibility with older Angular versions
- User explicitly requests traditional reactive forms
- The user says "don't refactor this form"

## Key Advantages

- **Type Safety**: Full TypeScript support with better intellisense
- **Reactivity**: Leverage Angular signals for efficient change detection
- **Performance**: Reduced change detection cycles compared to observables
- **Cleaner Syntax**: More intuitive API than traditional FormControl/FormGroup
- **Better Validation**: Signal-based validators with improved ergonomics

## Basic Structure

```typescript
import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input 
        formControlName="email" 
        placeholder="Email"
        type="email"
      />
      <div *ngIf="form.get('email')?.hasError('required')">
        Email is required
      </div>

      <input 
        formControlName="password" 
        placeholder="Password"
        type="password"
      />
      <div *ngIf="form.get('password')?.hasError('minlength')">
        Password must be at least 8 characters
      </div>

      <button 
        type="submit" 
        [disabled]="form.invalid"
      >
        Login
      </button>
    </form>
  `
})
export class LoginFormComponent {
  form = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8)
    ])
  });

  onSubmit() {
    if (this.form.valid) {
      console.log(this.form.value);
    }
  }
}
```

## Advanced Pattern with Signals

For enhanced reactivity and better type safety, combine FormGroup with Angular signals:

```typescript
import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-registration-form',
  standalone: true,
  imports: [ReactiveFormsModule]
})
export class RegistrationFormComponent {
  private formValue = signal<any>(null);
  private formStatus = signal<'VALID' | 'INVALID'>('INVALID');

  form = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    acceptTerms: new FormControl(false, Validators.requiredTrue)
  });

  constructor() {
    // Update signals when form changes
    this.form.statusChanges.subscribe(status => {
      this.formStatus.set(status as 'VALID' | 'INVALID');
    });
    this.form.valueChanges.subscribe(value => {
      this.formValue.set(value);
    });
  }

  get isFormValid() {
    return this.formStatus() === 'VALID';
  }

  onSubmit() {
    if (this.form.valid) {
      // Handle form submission
      console.log(this.formValue());
    }
  }
}
```

## Validation Patterns

Always include proper validation:

```typescript
// Built-in validators
Validators.required
Validators.minLength(n)
Validators.maxLength(n)
Validators.pattern(regex)
Validators.email
Validators.min(n)
Validators.max(n)

// Custom validator
function passwordStrengthValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (!value) return null;

  const hasNumber = /[0-9]/.test(value);
  const hasUpper = /[A-Z]/.test(value);
  const hasLower = /[a-z]/.test(value);
  const isLengthValid = value.length >= 8;

  const passwordValid = hasNumber && hasUpper && hasLower && isLengthValid;
  return passwordValid ? null : { passwordStrength: true };
}
```

## Important Notes

1. **Always use standalone components** with Signal Forms for modern Angular projects
2. **Import ReactiveFormsModule** for access to formControl, formGroup directives
3. **Prefer typed forms** with strict type checking when possible
4. **Keep validation logic** in validators, not in templates
5. **Use signals alongside forms** for reactive state management when needed

## Migration Note

If the user explicitly asks to migrate an existing form to Signal Forms, ensure you understand the current implementation first and create a careful migration plan.
