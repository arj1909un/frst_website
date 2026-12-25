import { Component, ElementRef, inject, OnDestroy, signal, viewChild } from '@angular/core';
import { CartService } from './cart.service';
import { Product } from './catalogue';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.html'
})
export class Cart implements OnDestroy {
  readonly cart = inject(CartService);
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
    this.added.set('');
    this.dialog().nativeElement.showModal();
  }

  ngOnDestroy() {
    window.clearTimeout(this.timer);
  }
}
