import { Component, input, computed, ViewEncapsulation } from '@angular/core';
import { FieldState } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-debug-panel',
  templateUrl: './debug-panel.html',
  styleUrls: ['./debug-panel.scss'],
  host: { class: 'debug' },
  imports: [JsonPipe],
  encapsulation: ViewEncapsulation.None,
})
export class DebugPanel {
  readonly form = input.required<FieldState<unknown>>();
  readonly formValue = computed(() => this.form().value());
  readonly formValid = computed(() => this.form().valid());
  readonly formTouched = computed(() => this.form().touched());
  readonly formDirty = computed(() => this.form().dirty());
  readonly formErrors = computed(() => this.form().errors());
}
