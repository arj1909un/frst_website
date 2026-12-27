import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-message',
  template: `
    <div class="message">
      <label>Enquiry for Pragya<textarea #field readonly [value]="text()" rows="4" (click)="field.select()"></textarea></label>
      <div class="msg-actions">
        <button type="button" class="shop-button" (click)="copy(field)">{{ feedback() || 'Copy message' }}</button>
        <a [href]="'https://www.instagram.com/' + username() + '/'" target="_blank" rel="noopener noreferrer" class="ig">Open Instagram ↗</a>
      </div>
      <small>Paste it in a DM to {{ '@' + username() }} to confirm availability and pricing.</small>
    </div>`
})
export class Message {
  readonly text = input.required<string>();
  readonly feedback = signal('');
  readonly username = input.required<string>();

  async copy(field: HTMLTextAreaElement) {
    try {
      await navigator.clipboard.writeText(this.text());
      this.feedback.set('Copied ✓');
    } catch {
      field.focus();
      field.select();
      this.feedback.set('Select Copy on your device');
    }
    setTimeout(() => this.feedback.set(''), 2400);
  }
}
