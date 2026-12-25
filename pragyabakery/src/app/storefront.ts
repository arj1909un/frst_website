import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { categories, Category, products } from './catalogue';
import { Cart } from './cart';

@Component({
  selector: 'app-storefront',
  imports: [RouterLink, Cart],
  templateUrl: './storefront.html'
})
export class Storefront {
  readonly category: Category | undefined = inject(ActivatedRoute).snapshot.data['category'];
  readonly menu = categories.filter(c => c.slug !== this.category?.slug);
  readonly items = products.filter(p => !this.category || p.category === this.category.slug);
}
