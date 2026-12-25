import { computed, Injectable, signal } from '@angular/core';
import { Product, products } from './catalogue';

const storageKey = 'dessert-trail.cart.v1';
type Quantities = Record<string, number>;

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly quantities = signal(this.restore());
  readonly lines = computed(() => {
    const quantities = this.quantities();
    return products.filter(p => quantities[p.id] > 0).map(product => ({
      product,
      quantity: quantities[product.id],
      subtotal: product.price * quantities[product.id]
    }));
  });
  readonly count = computed(() => this.lines().reduce((n, line) => n + line.quantity, 0));
  readonly total = computed(() => this.lines().reduce((n, line) => n + line.subtotal, 0));

  add(product: Product) {
    this.set(product.id, (this.quantities()[product.id] ?? 0) + 1);
  }

  decrease(product: Product) {
    const quantity = this.quantities()[product.id];
    if (quantity > 1) this.set(product.id, quantity - 1);
  }

  remove(product: Product) {
    this.set(product.id, 0);
  }

  private set(id: string, quantity: number) {
    const next = { ...this.quantities() };
    if (quantity > 0) next[id] = quantity;
    else delete next[id];
    this.quantities.set(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // The in-memory cart still works when storage is disabled.
    }
  }

  private restore(): Quantities {
    const quantities: Quantities = {};
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
      for (const { id } of products) {
        const n = saved?.[id];
        if (Number.isSafeInteger(n) && n > 0 && n <= 1_000_000) quantities[id] = n;
      }
    } catch {
      // Start empty if the browser can't read the saved cart.
    }
    return quantities;
  }
}
