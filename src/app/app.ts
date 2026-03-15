import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { DebugPanel } from './debug-panel/debug-panel';

interface SignUpForm2 {
  username: string;
}

interface SignUpForm {
  username: FormControl<string>;
}

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, FormField, DebugPanel, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected model = signal<SignUpForm2>({
    username: '',
  });

  protected form2 = form(this.model);

  protected form = new FormGroup<SignUpForm>({
    username: new FormControl<string>('', { nonNullable: true }),
  });

  submit(event: Event): void {
    event.preventDefault();

    console.log('Form:', this.form.value);
  }
}
