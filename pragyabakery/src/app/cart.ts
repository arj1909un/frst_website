import { Component, computed, input, ElementRef, inject, OnDestroy, signal, viewChild } from '@angular/core';
import { CartService } from './cart.service';
import { Product } from './catalogue';

import { Message } from './message';

@Component({
  imports: [Message],
  selector: 'app-cart',
  templateUrl: './cart.html'
})
export class Cart implements OnDestroy {
  readonly cart = inject(CartService);
  readonly username = input.required<string>();
  readonly showMessage = signal(false);
  readonly summary = computed(() => [
    'Hi Pragya! Are these available?',
    ...this.cart.lines().map(line => line.quantity + ' × ' + line.product.name),
    'Could you confirm the price and when they would be ready?'
  ].join('\n'));
  readonly added = signal('');
  readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private timer?: number;

  add(product: Product) {
    this.cart.add(product);
    this.added.set(product.name);
    window.clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.added.set(''), 3500);
  }

  open() {
    this.showMessage.set(false);
    this.added.set('');
    this.dialog().nativeElement.showModal();
  }

  ngOnDestroy() {
    window.clearTimeout(this.timer);
  }
}
