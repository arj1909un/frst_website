import { AfterViewInit, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { categories, Category, products, Product } from './catalogue';
import { Cart } from './cart';
import { Message } from './message';

// Enter the bakery's Instagram username with or without @.
const instagramUsername = 'pragyassnackbox';

@Component({
  selector: 'app-storefront',
  imports: [RouterLink, Cart, Message],
  templateUrl: './storefront.html'
})
export class Storefront implements AfterViewInit {
  readonly instagramHandle = instagramUsername.trim().replace(/^@/, '');
  readonly data = inject(ActivatedRoute).snapshot.data;
  readonly category: Category | undefined = this.data['category'];
  readonly page: string = this.data['page'] ?? (this.category ? 'category' : 'home');
  readonly menu = categories;
  readonly items = products.filter(p => this.category ? p.category === this.category.slug :
    this.page === 'menu' || !p.sample);
  readonly covers = ['strawberry', 'vanilla', 'choco-chip', 'lemon', 'chocolate-jar', 'blueberry', 'brownie'];
  readonly tiles = categories.map((cat, index) => ({
    ...cat, image: products.find(p => p.id === this.covers[index])!.image
  }));
  readonly paused = signal(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  readonly selected = signal<Product | null>(null);
  readonly draft = signal('');
  readonly nav = viewChild.required<ElementRef<HTMLElement>>('nav');
  readonly rail = viewChild<ElementRef<HTMLElement>>('rail');
  readonly next = signal(true);
  readonly prev = signal(false);
  ngAfterViewInit() {
    const nav = this.nav().nativeElement;
    const active = nav.querySelector<HTMLElement>('[aria-current=page]');
    if (active) nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
    requestAnimationFrame(() => this.checkScroll());
  }
  checkScroll() {
    const box = this.rail()?.nativeElement;
    if (!box) return;
    this.prev.set(box.scrollLeft > 2);
    this.next.set(box.scrollLeft + box.clientWidth < box.scrollWidth - 2);
  }
  slide(direction: number) {
    const box = this.rail()?.nativeElement;
    if (!box) return;
    const [first, second] = Array.from(box.children) as HTMLElement[];
    const step = second.offsetLeft - first.offsetLeft;
    box.scrollBy({ left: direction * step * Math.max(1, Math.floor(box.clientWidth / step)) });
  }
  prepare(event: Event, form: HTMLFormElement) {
    event.preventDefault();
    const lines = ['Hi Pragya! I’d like to enquire about a custom cake.'];
    new FormData(form).forEach((value, key) => {
      if (String(value).trim()) lines.push(key + ': ' + String(value).trim());
    });
    this.draft.set([...lines, 'Could you confirm availability and share a quote?'].join('\n'));
  }
}
